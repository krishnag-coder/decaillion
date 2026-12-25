import path from "node:path";
import { PrismaBetterSqlite3 } from "@prisma/adapter-better-sqlite3";
import { PrismaClient } from "@/generated/prisma/client";

const createClient = () => {
  const file = path.join(/* turbopackIgnore: true */ process.cwd(), "prisma", "dev.db");
  return new PrismaClient({ adapter: new PrismaBetterSqlite3({ url: process.env.DATABASE_URL ?? `file:${file}` }) });
};

// Dev hot reloads re-evaluate modules; keep one connection.
const store = globalThis as unknown as { decaillionDb?: ReturnType<typeof createClient> };
export const db = (store.decaillionDb ??= createClient());

export type Tx = Parameters<Parameters<typeof db.$transaction>[0]>[0];
