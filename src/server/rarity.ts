import { DECA_PROMPTS, getPrompt } from "@/data/decaPrompts";
import type { AnswerExample } from "@/lib/dto";
import { liveShare, tierForShare } from "@/lib/scoring";
import { createValidator, isDynamicKey, type ValidMatch } from "@/lib/validator";
import { db, type Tx } from "./db";

export const validator = createValidator(DECA_PROMPTS);

/** Current share of players who give this answer. Read it before recording the play. */
export async function shareOf(tx: Tx, promptId: string, match: Pick<ValidMatch, "key" | "weight">): Promise<number> {
  const [prompt, answer] = await Promise.all([
    tx.prompt.findUnique({ where: { id: promptId }, select: { plays: true } }),
    tx.answer.findUnique({ where: { promptId_key: { promptId, key: match.key } }, select: { count: true } }),
  ]);
  return liveShare(match.weight, answer?.count ?? 0, prompt?.plays ?? 0);
}

export async function countPlay(tx: Tx, promptId: string, plays = 1): Promise<void> {
  await tx.prompt.update({ where: { id: promptId }, data: { plays: { increment: plays } } });
}

/** Store one valid answer. Rule-accepted answers get a row the first time they appear. */
export async function countAnswer(tx: Tx, promptId: string, match: ValidMatch): Promise<void> {
  await tx.answer.upsert({
    where: { promptId_key: { promptId, key: match.key } },
    update: { count: { increment: 1 } },
    create: {
      promptId,
      key: match.key,
      text: match.text,
      definition: match.definition,
      family: match.family ?? null,
      weight: match.weight,
      dynamic: isDynamicKey(match.key),
      count: 1,
    },
  });
}

/** Every curated answer for a prompt, most common first, at live rarity. */
export async function rankedAnswers(promptId: string): Promise<AnswerExample[]> {
  getPrompt(promptId);
  const prompt = await db.prompt.findUniqueOrThrow({
    where: { id: promptId },
    include: { answers: { where: { dynamic: false } } },
  });
  return prompt.answers
    .map(({ text, definition, weight, count }) => {
      const share = liveShare(weight, count, prompt.plays);
      return { text, definition, share, tier: tierForShare(share).id };
    })
    .sort((a, b) => b.share - a.share);
}

/** One textbook answer and one rare one, to show after a round closes. */
export async function examplesFor(promptId: string, exclude: string | null, turn = Math.floor(Math.random() * 5)) {
  const ranked = (await rankedAnswers(promptId)).filter((answer) => answer.text !== exclude);
  const rarest = ranked.slice(-5);
  return { common: ranked[0] ?? null, rare: rarest[turn % rarest.length] ?? null };
}
