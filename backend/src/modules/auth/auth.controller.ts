import { Request, Response, NextFunction } from "express";
import * as authService from "./auth.service";

const COOKIE_NAME = "refresh_token";
const COOKIE_OPTIONS = {
  httpOnly: true,
  secure: process.env.NODE_ENV === "production",
  sameSite: "strict" as const,
  maxAge: 7 * 24 * 60 * 60 * 1000, // 7 days in ms
};

export async function register(req: Request, res: Response, next: NextFunction) {
  try {
    const { user, accessToken, refreshToken } = await authService.register(req.body);

    res.cookie(COOKIE_NAME, refreshToken, COOKIE_OPTIONS);

    res.status(201).json({
      success: true,
      data: { user, accessToken },
    });
  } catch (err) {
    next(err);
  }
}

export async function login(req: Request, res: Response, next: NextFunction) {
  try {
    const { user, accessToken, refreshToken } = await authService.login(req.body);

    res.cookie(COOKIE_NAME, refreshToken, COOKIE_OPTIONS);

    res.status(200).json({
      success: true,
      data: { user, accessToken },
    });
  } catch (err) {
    next(err);
  }
}

export async function refresh(req: Request, res: Response, next: NextFunction) {
  try {
    const incomingToken: string = req.cookies[COOKIE_NAME] ?? req.body?.refreshToken ?? "";

    const { accessToken, refreshToken } = await authService.refreshTokens(incomingToken);

    res.cookie(COOKIE_NAME, refreshToken, COOKIE_OPTIONS);

    res.status(200).json({
      success: true,
      data: { accessToken },
    });
  } catch (err) {
    next(err);
  }
}

export async function logout(req: Request, res: Response, next: NextFunction) {
  try {
    const token: string = req.cookies[COOKIE_NAME] ?? req.body?.refreshToken ?? "";

    await authService.logout(token);

    res.clearCookie(COOKIE_NAME);

    res.status(200).json({ success: true, message: "Logged out successfully" });
  } catch (err) {
    next(err);
  }
}
