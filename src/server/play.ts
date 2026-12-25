import { getConcept } from "@/data/reverseConcepts";
import type { Round } from "@/generated/prisma/client";
import { judgeClue } from "@/lib/clueJudge";
import type { AnswerResult, BlitzResult } from "@/lib/dto";
import { blitzPoints, comboBonus, MAX_ATTEMPTS, nextCombo, TIERS, tierForShare, type TierId } from "@/lib/scoring";
import { normalize } from "@/lib/text";
import type { ValidMatch } from "@/lib/validator";
import { db } from "./db";
import { GameError } from "./http";
import { countAnswer, countPlay, examplesFor, shareOf, validator } from "./rarity";
import { isClosed, isExpired, loadSession, logOf, type SessionWithRounds } from "./sessions";

interface Outcome {
  tier: TierId;
  share: number | null;
  text: string | null;
  key: string | null;
  definition: string | null;
  match: ValidMatch | null;
}

const MISS: Outcome = { tier: "MISS", share: null, text: null, key: null, definition: null, match: null };

const REJECTIONS = {
  empty: "Type an answer first.",
  restates: "That repeats the prompt. Name one specific answer.",
  unknown: "Not on the list. Try another answer.",
} as const;

export interface Submission {
  index: number;
  text: string;
  giveUp: boolean;
}

export async function submitAnswer(playerId: string, sessionId: string, input: Submission): Promise<AnswerResult> {
  const session = await loadSession(playerId, sessionId);
  if (session.mode === "blitz") throw new GameError(400, "Rapid-Fire answers use their own endpoint.");
  const round = session.rounds[input.index];
  if (!round || round.status === "pending") throw new GameError(409, "That round has not started.");
  if (isClosed(round)) return closedResult(session, round, null, false);

  const late = isExpired(round, Date.now());
  if (late || (input.giveUp && !input.text.trim())) return closeRound(session, round, MISS, late);

  const verdict = session.mode === "reverse" ? await judgeReverse(round, input.text) : await judgePrompt(round, input.text);
  if ("outcome" in verdict) return closeRound(session, round, verdict.outcome, false, input.text);
  if (input.giveUp) return closeRound(session, round, MISS, false);
  if (verdict.free) return { status: "retry", message: verdict.message, attemptsLeft: MAX_ATTEMPTS - round.attempts };

  const attempts = round.attempts + 1;
  if (attempts >= MAX_ATTEMPTS) return closeRound(session, round, MISS, false);
  await db.round.updateMany({ where: { id: round.id, status: "active" }, data: { attempts } });
  return { status: "retry", message: verdict.message, attemptsLeft: MAX_ATTEMPTS - attempts };
}

type Verdict = { outcome: Outcome } | { message: string; free: boolean };

async function judgePrompt(round: Round, text: string): Promise<Verdict> {
  const match = validator.validate(round.subjectId, text);
  if (!match.ok) return { message: REJECTIONS[match.reason], free: match.reason !== "unknown" };
  const share = await shareOf(db, round.subjectId, match);
  return {
    outcome: { tier: tierForShare(share).id, share, text: match.text, key: match.key, definition: match.definition, match },
  };
}

/** Un-DECAillion: the clue's best matching category decides the rarity, live where a real prompt backs it. */
async function judgeReverse(round: Round, clue: string): Promise<Verdict> {
  const concept = getConcept(round.subjectId);
  const facets = await Promise.all(
    concept.facets.map(async (facet) =>
      facet.source ? { ...facet, weight: await shareOf(db, facet.source.promptId, { key: facet.source.key, weight: facet.weight }) } : facet,
    ),
  );
  const verdict = judgeClue({ ...concept, facets }, clue);
  if (!verdict.ok) return { message: verdict.message, free: verdict.reason === "short" };
  return {
    outcome: {
      tier: tierForShare(verdict.weight).id,
      share: verdict.weight,
      text: clue.trim().slice(0, 120),
      key: null,
      definition: `Judged as: ${verdict.label}`,
      match: null,
    },
  };
}

async function closeRound(
  session: SessionWithRounds, round: Round, outcome: Outcome, late: boolean, typed?: string,
): Promise<AnswerResult> {
  const points = TIERS[outcome.tier].points;
  const combo = nextCombo(session.combo, outcome.tier);
  const bonus = session.mode === "study" ? 0 : comboBonus(combo);

  await db.$transaction(async (tx) => {
    const { count } = await tx.round.updateMany({
      where: { id: round.id, status: "active" },
      data: {
        status: outcome.tier === "MISS" ? "miss" : "hit",
        closedAt: new Date(),
        answerText: outcome.text,
        answerKey: outcome.key,
        definition: outcome.definition,
        tier: outcome.tier,
        share: outcome.share,
        points,
        bonus,
      },
    });
    if (count === 0) return; // Another request closed it first.
    await tx.gameSession.update({
      where: { id: session.id },
      data: { score: { increment: points + bonus }, combo, bestCombo: Math.max(session.bestCombo, combo) },
    });
    if (session.mode === "reverse") return;
    await countPlay(tx, round.subjectId);
    if (outcome.match) await countAnswer(tx, round.subjectId, outcome.match);
  });

  const updated = await loadSession(session.playerId, session.id);
  return closedResult(updated, updated.rounds[round.index]!, typed ?? null, late);
}

async function closedResult(session: SessionWithRounds, round: Round, typed: string | null, late: boolean): Promise<AnswerResult> {
  const renamed = typed && round.answerKey && round.answerText && normalize(typed) !== normalize(round.answerText);
  return {
    status: "closed",
    round: logOf(session, round),
    matchedAs: renamed ? round.answerText : null,
    late,
    score: session.score,
    combo: session.combo,
    isLast: session.mode !== "study" && session.rounds.every(isClosed),
    examples: session.mode === "reverse" ? { common: null, rare: null } : await examplesFor(round.subjectId, round.answerText),
  };
}

/** Boardroom Rapid-Fire: lock as many answers as possible before the deadline. */
export async function submitBlitz(playerId: string, sessionId: string, text: string): Promise<BlitzResult> {
  const session = await loadSession(playerId, sessionId);
  const round = session.rounds[0];
  if (session.mode !== "blitz" || !round) throw new GameError(400, "This is not a Rapid-Fire game.");
  if (round.status !== "active" || isExpired(round, Date.now())) return { status: "over" };

  const match = validator.validate(round.subjectId, text);
  if (!match.ok) return { status: "invalid", message: match.reason === "unknown" ? "Not on the list" : REJECTIONS[match.reason] };
  const family = match.family ?? "Other";

  return db.$transaction(async (tx) => {
    const entries = await tx.entry.findMany({ where: { roundId: round.id }, select: { key: true, family: true } });
    if (entries.some((entry) => entry.key === match.key)) return { status: "duplicate" as const, message: `${match.text} is already locked` };
    const share = await shareOf(tx, round.subjectId, match);
    const tier = tierForShare(share);
    const { multiplier, points } = blitzPoints(tier.id, entries.filter((entry) => entry.family === family).length);
    await tx.entry.create({
      data: { roundId: round.id, key: match.key, text: match.text, family, tier: tier.id, share, base: tier.points, multiplier, points },
    });
    const { score } = await tx.gameSession.update({ where: { id: session.id }, data: { score: { increment: points } } });
    await countAnswer(tx, round.subjectId, match);
    return { status: "locked" as const, entry: { text: match.text, family, tier: tier.id, multiplier, points }, score };
  });
}
