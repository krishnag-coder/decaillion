import { describe, expect, it } from "vitest";
import { DECA_PROMPTS } from "@/data/decaPrompts";
import { REVERSE_CONCEPTS } from "@/data/reverseConcepts";
import { judgeClue } from "@/lib/clueJudge";
import { dailyPromptIds, previousDate, utcDate } from "@/lib/daily";
import {
  applyCollisions, blitzPoints, comboBonus, descentDepth, liveShare, nextCombo, percentileFor, rankFor, stageFor, tierForShare,
} from "@/lib/scoring";

describe("daily seed", () => {
  it("is deterministic, covers all 7 clusters, and changes daily", () => {
    const today = dailyPromptIds("2026-12-25", DECA_PROMPTS);
    expect(dailyPromptIds("2026-12-25", [...DECA_PROMPTS].reverse())).toEqual(today);
    expect(new Set(today.map((id) => DECA_PROMPTS.find((p) => p.id === id)!.cluster)).size).toBe(7);
    expect(dailyPromptIds("2026-12-26", DECA_PROMPTS)).not.toEqual(today);
  });

  it("does not repeat a prompt until its cluster is used up", () => {
    const start = Math.ceil(Date.parse("2027-01-01") / 86_400_000 / 13) * 13;
    const seen = new Set<string>();
    for (let day = start; day < start + 13; day++) {
      const id = dailyPromptIds(utcDate(new Date(day * 86_400_000)), DECA_PROMPTS).find((x) => x.startsWith("mk-"))!;
      expect(seen.has(id)).toBe(false);
      seen.add(id);
    }
    expect(previousDate("2027-01-01")).toBe("2026-12-31");
  });
});

describe("scoring", () => {
  it("maps shares to the published tiers", () => {
    const points = [0.45, 0.15, 0.1, 0.05, 0.02, 0.01, 0.002].map((share) => tierForShare(share).points);
    expect(points).toEqual([10, 10, 20, 40, 65, 85, 100]);
  });

  it("keeps every seeded weight in its own tier before anyone plays", () => {
    for (const prompt of DECA_PROMPTS) for (const a of prompt.answers) expect(tierForShare(liveShare(a.weight, 0, 0)).points).toBeGreaterThan(0);
  });

  it("makes an answer more common as people use it", () => {
    const fresh = liveShare(0.002, 0, 0);
    expect(liveShare(0.002, 1, 1)).toBeGreaterThan(fresh);
    expect(tierForShare(liveShare(0.002, 1, 1)).id).toBe("DECAILLION");
    expect(tierForShare(liveShare(0.002, 60, 300)).id).toBe("ASSOCIATE");
    expect(tierForShare(liveShare(0.3, 0, 4000)).id).toBe("STATE");
  });

  it("builds and breaks combos", () => {
    expect(nextCombo(2, "REGIONAL")).toBe(3);
    expect(nextCombo(2, "ASSOCIATE")).toBe(0);
    expect([0, 1, 2, 3, 4, 5, 9].map(comboBonus)).toEqual([0, 0, 10, 15, 20, 25, 25]);
  });

  it("rewards variety in blitz", () => {
    expect([0, 1, 2, 3, 8].map((n) => blitzPoints("REGIONAL", n).points)).toEqual([60, 40, 30, 20, 10]);
  });

  it("halves both players on a collision and ignores misses", () => {
    const result = applyCollisions([
      { id: "a", key: "x", base: 65 },
      { id: "b", key: "x", base: 65 },
      { id: "c", key: "y", base: 40 },
      { id: "d", key: null, base: 0 },
      { id: "e", key: null, base: 0 },
    ]);
    expect(result.map((r) => r.points)).toEqual([32, 32, 40, 0, 0]);
    expect(result.map((r) => r.collided)).toEqual([true, true, false, false, false]);
  });

  it("descends to the glass at 700", () => {
    expect(descentDepth(0)).toBe(0);
    expect(descentDepth(700)).toBe(1);
    expect(descentDepth(999)).toBe(1);
    expect(stageFor(699).short).toBe("Finalist");
    expect(stageFor(700).short).toBe("Glass");
  });

  it("ranks and percentiles stay in range", () => {
    expect(rankFor(0).label).toBe("Chapter Member");
    expect(rankFor(12000)).toMatchObject({ label: "ICDC Glass Champion", next: null });
    expect(percentileFor("daily", 0, 0, 0)).toBeLessThan(10);
    expect(percentileFor("daily", 800, 0, 0)).toBe(99);
    expect(percentileFor("daily", 260, 1000, 1000)).toBeGreaterThan(90);
  });
});

describe("clue judge", () => {
  const judge = (answer: string, clue: string) => judgeClue(REVERSE_CONCEPTS.find((c) => c.answer === answer)!, clue);

  it("accepts real categories and prefers the rarer reading", () => {
    expect(judge("Loss leader pricing", "types of pricing strategies")).toMatchObject({ ok: true });
    const store = judge("Loss leader pricing", "ways supermarkets attract shoppers");
    expect(store).toMatchObject({ ok: true, weight: 0.022 });
    expect(judge("SWOT analysis", "strategic planning frameworks for a business")).toMatchObject({ ok: true });
  });

  it("explains each rejection", () => {
    expect(judge("Loss leader pricing", "kinds of loss leader")).toMatchObject({ reason: "leak" });
    expect(judge("SWOT analysis", "strengths and weaknesses tools")).toMatchObject({ reason: "leak" });
    expect(judge("Kaizen", "things")).toMatchObject({ reason: "short" });
    expect(judge("Kaizen", "a business term")).toMatchObject({ reason: "vague" });
    expect(judge("Kaizen", "flavors of ice cream")).toMatchObject({ reason: "unrelated" });
  });
});
