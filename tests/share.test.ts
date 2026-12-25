import { expect, it } from "vitest";
import type { RoundLog, Scorecard } from "@/lib/dto";
import type { TierId } from "@/lib/scoring";
import { shareText } from "@/lib/share";

const round = (index: number, tier: TierId): RoundLog => ({
  index, tier, cluster: "MK", prompt: "Secret prompt", status: "hit", answer: "Secret answer", definition: null, share: 0.1, points: 0, bonus: 0,
});
const card: Scorecard = {
  id: "x", mode: "daily", cluster: null, dailyDate: "2026-12-25", score: 640, bestCombo: 3, percentile: { value: 90, realScores: 0 },
  xp: { earned: 0, before: 0, after: 0 }, dailyStreak: 4, newBadges: [], entries: [], mastery: [],
  rounds: (["ASSOCIATE", "STATE", "ICDC", "DECAILLION", "COMMON", "REGIONAL", "MISS"] as TierId[]).map((tier, i) => round(i, tier)),
};

it("builds a spoiler-free share grid", () => {
  const text = shareText(card);
  expect(text).toBe("DECAILLION Daily Dive #2\n🟦🟨💎👑⬜🟩⬛\n640 pts · ICDC Finalist · 🔥 4\n[All clusters]");
  expect(text).not.toContain("Secret");
  expect(shareText({ ...card, mode: "gauntlet", dailyDate: null, cluster: "FN" })).toContain("[Finance]");
});
