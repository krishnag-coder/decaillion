import { PrismaBetterSqlite3 } from "@prisma/adapter-better-sqlite3";
import { DECA_PROMPTS } from "../src/data/decaPrompts";
import { PrismaClient } from "../src/generated/prisma/client";

/** Idempotent: refreshes dataset fields and keeps every play count. */
async function main() {
  const url = process.env.DATABASE_URL ?? "file:./prisma/dev.db";
  const db = new PrismaClient({ adapter: new PrismaBetterSqlite3({ url }) });

  const existing = new Map((await db.answer.findMany()).map((row) => [`${row.promptId}\n${row.key}`, row]));
  await db.$transaction(
    DECA_PROMPTS.map(({ id, cluster, text, level, blitz }) =>
      db.prompt.upsert({
        where: { id },
        create: { id, cluster, text, level, blitz },
        update: { cluster, text, level, blitz },
      }),
    ),
  );

  const rows = DECA_PROMPTS.flatMap((prompt) =>
    prompt.answers.map((answer) => ({
      promptId: prompt.id,
      key: answer.key,
      text: answer.text,
      aliases: JSON.stringify(answer.aliases),
      definition: answer.definition,
      family: answer.family ?? null,
      weight: answer.weight,
      dynamic: false,
    })),
  );
  const missing = rows.filter((row) => !existing.has(`${row.promptId}\n${row.key}`));
  const changed = rows.flatMap((row) => {
    const old = existing.get(`${row.promptId}\n${row.key}`);
    if (!old) return [];
    const same =
      old.text === row.text && old.aliases === row.aliases && old.definition === row.definition &&
      old.family === row.family && old.weight === row.weight && old.dynamic === row.dynamic;
    return same ? [] : [db.answer.update({ where: { id: old.id }, data: row })];
  });
  await db.answer.createMany({ data: missing });
  if (changed.length) await db.$transaction(changed);

  console.log(`Seeded ${DECA_PROMPTS.length} prompts, ${rows.length} answers (${missing.length} new, ${changed.length} updated)`);
  await db.$disconnect();
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
