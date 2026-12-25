// Prints dataset statistics and alias collisions. Run: npx tsx scripts/audit-data.ts
import { DECA_PROMPTS } from "@/data/decaPrompts";
import { REVERSE_CONCEPTS } from "@/data/reverseConcepts";
import { compact } from "@/lib/text";

let answers = 0;
let problems = 0;
const flag = (id: string, message: string) => {
  problems++;
  console.log(`${id}: ${message}`);
};
for (const prompt of DECA_PROMPTS) {
  answers += prompt.answers.length;
  if (prompt.answers.length < 30 || prompt.answers.length > 60) flag(prompt.id, `${prompt.answers.length} answers`);
  const owner = new Map<string, string>();
  for (const answer of prompt.answers) {
    if (!answer.definition) flag(prompt.id, `no definition: ${answer.text}`);
    if (prompt.blitz !== Boolean(answer.family)) flag(prompt.id, `family mismatch: ${answer.text}`);
    for (const spelling of [answer.text, ...answer.aliases]) {
      const key = compact(spelling);
      const existing = owner.get(key);
      if (existing && existing !== answer.text) flag(prompt.id, `"${spelling}" in both "${existing}" and "${answer.text}"`);
      owner.set(key, answer.text);
    }
  }
}
const count = (key: "cluster" | "level") =>
  DECA_PROMPTS.reduce<Record<string, number>>((acc, p) => ({ ...acc, [p[key]]: (acc[p[key]] ?? 0) + 1 }), {});
console.log({ prompts: DECA_PROMPTS.length, answers, blitz: DECA_PROMPTS.filter((p) => p.blitz).length, problems, ...count("cluster"), ...count("level") });

for (const concept of REVERSE_CONCEPTS) {
  const best = Math.min(...concept.facets.map((f) => f.weight));
  if (best >= 0.08) console.log(`${concept.answer}: rarest category is only ${best}`);
}
