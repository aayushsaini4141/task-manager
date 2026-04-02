import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { prisma } from "../../lib/prisma";
import { env } from "../../config/env";
import { AppError } from "../../utils/AppError";
import { RegisterInput, LoginInput } from "./auth.schema";

function signAccessToken(userId: string, email: string) {
  return jwt.sign({ sub: userId, email }, env.ACCESS_TOKEN_SECRET, {
    expiresIn: env.ACCESS_TOKEN_EXPIRES_IN as jwt.SignOptions["expiresIn"],
  });
}

function signRefreshToken(userId: string) {
  return jwt.sign({ sub: userId }, env.REFRESH_TOKEN_SECRET, {
    expiresIn: env.REFRESH_TOKEN_EXPIRES_IN as jwt.SignOptions["expiresIn"],
  });
}

// convert "7d", "15m" etc to ms so we can store the expiry date
function parseExpiryMs(expiry: string): number {
  const unit = expiry.slice(-1);
  const val = parseInt(expiry.slice(0, -1), 10);
  if (unit === "s") return val * 1000;
  if (unit === "m") return val * 60 * 1000;
  if (unit === "h") return val * 60 * 60 * 1000;
  if (unit === "d") return val * 24 * 60 * 60 * 1000;
  return 7 * 24 * 60 * 60 * 1000;
}

function refreshExpiry() {
  return new Date(Date.now() + parseExpiryMs(env.REFRESH_TOKEN_EXPIRES_IN));
}

export async function register(input: RegisterInput) {
  const existing = await prisma.user.findUnique({ where: { email: input.email } });
  if (existing) throw new AppError(409, "Email already in use");

  const hashed = await bcrypt.hash(input.password, 12);

  const user = await prisma.user.create({
    data: { name: input.name, email: input.email, password: hashed },
    select: { id: true, name: true, email: true, createdAt: true },
  });

  const accessToken = signAccessToken(user.id, user.email);
  const refreshToken = signRefreshToken(user.id);

  await prisma.refreshToken.create({
    data: { token: refreshToken, userId: user.id, expiresAt: refreshExpiry() },
  });

  return { user, accessToken, refreshToken };
}

export async function login(input: LoginInput) {
  const user = await prisma.user.findUnique({ where: { email: input.email } });
  if (!user) throw new AppError(401, "Invalid email or password");

  const ok = await bcrypt.compare(input.password, user.password);
  if (!ok) throw new AppError(401, "Invalid email or password");

  const accessToken = signAccessToken(user.id, user.email);
  const refreshToken = signRefreshToken(user.id);

  await prisma.refreshToken.create({
    data: { token: refreshToken, userId: user.id, expiresAt: refreshExpiry() },
  });

  const { password: _pw, ...safeUser } = user;
  return { user: safeUser, accessToken, refreshToken };
}

export async function refreshTokens(incomingToken: string) {
  if (!incomingToken) throw new AppError(401, "Refresh token missing");

  let payload: { sub: string };
  try {
    payload = jwt.verify(incomingToken, env.REFRESH_TOKEN_SECRET) as { sub: string };
  } catch {
    throw new AppError(401, "Invalid or expired refresh token");
  }

  // make sure it's still in the db (handles logout/revocation)
  const stored = await prisma.refreshToken.findUnique({
    where: { token: incomingToken },
    include: { user: true },
  });

  if (!stored || stored.expiresAt < new Date()) {
    throw new AppError(401, "Refresh token revoked or expired");
  }

  await prisma.refreshToken.delete({ where: { id: stored.id } });

  const newAccessToken = signAccessToken(stored.user.id, stored.user.email);
  const newRefreshToken = signRefreshToken(stored.user.id);

  await prisma.refreshToken.create({
    data: { token: newRefreshToken, userId: stored.user.id, expiresAt: refreshExpiry() },
  });

  return { accessToken: newAccessToken, refreshToken: newRefreshToken };
}

export async function logout(refreshToken: string) {
  if (!refreshToken) return;
  await prisma.refreshToken.deleteMany({ where: { token: refreshToken } });
}
