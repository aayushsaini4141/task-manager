import { env } from "./config/env";
import app from "./app";
import { prisma } from "./lib/prisma";

async function main() {
  await prisma.$connect();
  console.log("db connected");

  app.listen(env.PORT, () => {
    console.log(`server running on port ${env.PORT}`);
  });
}

main().catch((err) => {
  console.error("failed to start:", err);
  process.exit(1);
});

process.on("SIGINT", async () => {
  await prisma.$disconnect();
  process.exit(0);
});
