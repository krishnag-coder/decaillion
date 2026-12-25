import { PrismaBetterSqlite3 } from "@prisma/adapter-better-sqlite3";
import { PrismaClient } from "../src/generated/prisma/client";
import { seedDatabase } from "./seedDatabase";

async function main() {
  const db = new PrismaClient({ adapter: new PrismaBetterSqlite3({ url: process.env.DATABASE_URL ?? "file:./prisma/dev.db" }) });
  console.log(await seedDatabase(db));
  await db.$disconnect();
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
