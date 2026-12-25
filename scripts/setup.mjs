// Zero-setup bootstrap: generate the Prisma client, apply migrations, seed.
// Runs before dev, build and start. A stamp of the inputs makes repeat runs instant.
import { createHash } from "node:crypto";
import { spawnSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
process.chdir(root);

const stampFile = "prisma/dev.db-setup.json";
const url = process.env.DATABASE_URL ?? "file:./prisma/dev.db";
const dbFile = path.resolve(root, url.replace(/^file:/, ""));

function listFiles(target) {
  if (!fs.existsSync(target)) return [];
  if (fs.statSync(target).isFile()) return [target];
  return fs.readdirSync(target).sort().flatMap((name) => listFiles(path.join(target, name)));
}

function hashOf(...targets) {
  const hash = createHash("sha256");
  for (const file of targets.flatMap(listFiles)) hash.update(file).update(fs.readFileSync(file));
  return hash.digest("hex");
}

function run(label, script, ...args) {
  console.log(`  ${label}`);
  const result = spawnSync(process.execPath, [script, ...args], { encoding: "utf8", env: process.env });
  if (result.status !== 0) {
    console.error(result.stdout, result.stderr);
    console.error(`\nSetup failed while running: ${label}`);
    process.exit(result.status ?? 1);
  }
}

const inputs = {
  schema: hashOf("prisma/schema.prisma", "prisma/migrations", "node_modules/prisma/package.json"),
  data: hashOf("src/data", "src/lib/text.ts", "prisma/seed.ts", "prisma/seedDatabase.ts"),
  db: url,
};
let previous = {};
try {
  previous = JSON.parse(fs.readFileSync(stampFile, "utf8"));
} catch {
  // First run, or an unreadable stamp: do everything.
}
if (process.argv.includes("--force")) previous = {};

const needsClient = previous.schema !== inputs.schema || !fs.existsSync("src/generated/prisma/client.ts");
const needsDb = previous.schema !== inputs.schema || previous.db !== inputs.db || !fs.existsSync(dbFile);
const needsSeed = needsDb || previous.data !== inputs.data;

if (needsClient || needsDb || needsSeed) {
  console.log("DECAILLION setup");
  const prisma = "node_modules/prisma/build/index.js";
  if (needsClient) run("Generating database client", prisma, "generate");
  if (needsDb) run("Applying migrations", prisma, "migrate", "deploy");
  if (needsSeed) run("Seeding prompts and answers", "node_modules/tsx/dist/cli.mjs", "prisma/seed.ts", "prisma/seedDatabase.ts");
  fs.writeFileSync(stampFile, JSON.stringify(inputs, null, 2));
  console.log("  Ready\n");
}
