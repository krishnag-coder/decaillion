import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import Database from "better-sqlite3";
import { afterAll, beforeAll, describe, expect, it } from "vitest";
import type { Player } from "@/generated/prisma/client";
import { getPrompt } from "@/data/decaPrompts";
import type { AnswerResult } from "@/lib/dto";

/** Game rules against a real, throwaway SQLite file. */
const dir = fs.mkdtempSync(path.join(os.tmpdir(), "decaillion-"));
const file = path.join(dir, "test.db");
process.env.DATABASE_URL = `file:${file}`;

const load = async () => ({
  ...(await import("@/server/db")),
  ...(await import("@/server/sessions")),
  ...(await import("@/server/play")),
  ...(await import("@/server/results")),
  ...(await import("@/server/rooms")),
  ...(await import("@/server/player")),
});
let s: Awaited<ReturnType<typeof load>>;

beforeAll(async () => {
  const sqlite = new Database(file);
  const migrations = path.join(__dirname, "../prisma/migrations");
  for (const name of fs.readdirSync(migrations).sort()) {
    const sql = path.join(migrations, name, "migration.sql");
    if (fs.existsSync(sql)) sqlite.exec(fs.readFileSync(sql, "utf8"));
  }
  sqlite.close();
  s = await load();
  const { seedDatabase } = await import("../prisma/seedDatabase");
  await seedDatabase(s.db as never);
}, 30_000);

afterAll(async () => {
  await s.db.$disconnect();
  fs.rmSync(dir, { recursive: true, force: true });
});

const newPlayer = (name = ""): Promise<Player> => s.db.player.create({ data: { id: crypto.randomUUID(), name } });
const closed = (result: AnswerResult) => {
  if (result.status !== "closed") throw new Error(`Expected a closed round, got: ${result.message}`);
  return result;
};
const subject = async (sessionId: string, index: number) =>
  (await s.db.round.findUniqueOrThrow({ where: { sessionId_index: { sessionId, index } } })).subjectId;
const pick = async (sessionId: string, index: number, from: "common" | "rare") => {
  const { answers } = getPrompt(await subject(sessionId, index));
  const sorted = [...answers].sort((a, b) => b.weight - a.weight);
  return (from === "common" ? sorted[0] : sorted.at(-1))!.text;
};

describe("solo games", () => {
  it("plays a daily from start to scorecard, awarding XP and streak once", async () => {
    const player = await newPlayer();
    const session = await s.createSession(player, { mode: "daily" });
    expect((await s.createSession(player, { mode: "daily" })).id).toBe(session.id);
    expect(s.sessionView(session).log.every((round) => round.prompt === "")).toBe(true);

    for (let index = 0; index < 7; index++) {
      await s.startRound(player.id, session.id);
      const result = closed(await s.submitAnswer(player.id, session.id, { index, text: await pick(session.id, index, "rare"), giveUp: false }));
      expect(result.round.tier).toBe("DECAILLION");
      expect(result.isLast).toBe(index === 6);
    }
    const [card, again] = await Promise.all([s.finishSession(player, session.id), s.finishSession(player, session.id)]);
    expect(card.score).toBe(700 + 10 + 15 + 20 + 25 * 3);
    expect(card.newBadges).toEqual(expect.arrayContaining(["first-dive", "one-in-a-decaillion", "glass-winner", "flawless"]));
    const after = await s.db.player.findUniqueOrThrow({ where: { id: player.id } });
    expect(after.xp).toBe(Math.max(card.xp.earned, again.xp.earned));
    expect(after.dailyStreak).toBe(1);
    expect((await s.leaderboard(player.id, session.dailyDate!))[0]).toMatchObject({ rank: 1, isYou: true });
  });

  it("scores a double submit once", async () => {
    const player = await newPlayer();
    const session = await s.createSession(player, { mode: "gauntlet", cluster: "MK" });
    await s.startRound(player.id, session.id);
    const text = await pick(session.id, 0, "common");
    await Promise.all([1, 2, 3].map(() => s.submitAnswer(player.id, session.id, { index: 0, text, giveUp: false })));
    const after = await s.loadSession(player.id, session.id);
    expect(after.score).toBe(after.rounds[0]!.points);
    expect(after.rounds[0]!.points).toBe(10);
  });

  it("closes a round as a miss after the deadline, even with a right answer", async () => {
    const player = await newPlayer();
    const session = await s.createSession(player, { mode: "gauntlet", cluster: "FN" });
    await s.startRound(player.id, session.id);
    await s.db.round.update({ where: { sessionId_index: { sessionId: session.id, index: 0 } }, data: { deadline: new Date(Date.now() - 5000) } });
    const result = closed(await s.submitAnswer(player.id, session.id, { index: 0, text: await pick(session.id, 0, "common"), giveUp: false }));
    expect(result).toMatchObject({ late: true, round: { status: "miss", points: 0 } });
  });

  it("allows three wrong tries and refuses rounds that have not started", async () => {
    const player = await newPlayer();
    const session = await s.createSession(player, { mode: "gauntlet", cluster: "HT" });
    await expect(s.submitAnswer(player.id, session.id, { index: 0, text: "x", giveUp: false })).rejects.toThrow("not started");
    await s.startRound(player.id, session.id);
    const attempt = () => s.submitAnswer(player.id, session.id, { index: 0, text: "zzzz qqqq", giveUp: false });
    expect(await attempt()).toMatchObject({ status: "retry", attemptsLeft: 2 });
    expect(await attempt()).toMatchObject({ status: "retry", attemptsLeft: 1 });
    expect(closed(await attempt()).round.status).toBe("miss");
    await expect(s.finishSession(player, session.id)).rejects.toThrow("Finish every round");
  });

  it("keeps other players out of a session", async () => {
    const session = await s.createSession(await newPlayer(), { mode: "study" });
    await expect(s.startRound((await newPlayer()).id, session.id)).rejects.toThrow("not found");
  });

  it("runs study without a clock and reviews 5 common and 5 rare answers", async () => {
    const player = await newPlayer();
    const session = await s.createSession(player, { mode: "study", cluster: "EN", timed: false });
    for (let index = 0; index < 3; index++) {
      expect((await s.startRound(player.id, session.id)).deadline).toBeNull();
      await expect(s.reviewRound(player.id, session.id, index)).rejects.toThrow("before reviewing");
      closed(await s.submitAnswer(player.id, session.id, { index, text: "", giveUp: true }));
      const review = await s.reviewRound(player.id, session.id, index);
      expect([review.common.length, review.rare.length]).toEqual([5, 5]);
      expect(review.rare.every((a) => a.tier === "DECAILLION" && a.definition)).toBe(true);
    }
    expect((await s.finishSession(player, session.id)).rounds).toHaveLength(3);
  });

  it("rewards variety in blitz and refuses repeats", async () => {
    const player = await newPlayer();
    const session = await s.createSession(player, { mode: "blitz", promptId: "mk-pricing-strategies" });
    await s.startRound(player.id, session.id);
    const send = (text: string) => s.submitBlitz(player.id, session.id, text);
    expect(await send("penetration pricing")).toMatchObject({ status: "locked", entry: { multiplier: 1.5 } });
    expect(await send("Penetration")).toMatchObject({ status: "duplicate" });
    expect(await send("pizza pricing")).toMatchObject({ status: "invalid" });
    const card = await s.finishSession(player, session.id);
    expect(card.entries).toHaveLength(1);
    expect(await send("price skimming")).toEqual({ status: "over" });
  });

  it("judges Un-DECAillion clues", async () => {
    const player = await newPlayer();
    const session = await s.createSession(player, { mode: "reverse" });
    await s.db.round.update({ where: { sessionId_index: { sessionId: session.id, index: 0 } }, data: { subjectId: "rev-kaizen" } });
    expect(await s.startRound(player.id, session.id)).toMatchObject({ text: "Kaizen" });
    expect(await s.submitAnswer(player.id, session.id, { index: 0, text: "kaizen methods list", giveUp: false })).toMatchObject({ status: "retry" });
    const result = closed(await s.submitAnswer(player.id, session.id, { index: 0, text: "Japanese business words", giveUp: false }));
    expect(result.round.points).toBeGreaterThanOrEqual(40);
  });

  it("shifts rarity as answers are stored", async () => {
    const before = await s.db.answer.aggregate({ _sum: { count: true } });
    expect(before._sum.count).toBeGreaterThan(5);
  });
});

describe("rooms", () => {
  it("halves matching answers, hides answers until the reveal, and counts plays", async () => {
    const [host, guest] = [await newPlayer("Ana"), await newPlayer("Ben")];
    const { code } = await s.createRoom(host, { kind: "online", hostName: "Ana", rounds: 3, seconds: 20, names: [] });
    await expect(s.actOnRoom(host, code, { type: "start" })).rejects.toThrow("two players");
    await expect(s.joinRoom(guest, code, "ana")).rejects.toThrow("already has that name");
    await s.joinRoom(guest, code.toLowerCase(), "Ben");
    await expect(s.actOnRoom(guest, code, { type: "start" })).rejects.toThrow("Only the host");
    await s.actOnRoom(host, code, { type: "start" });

    const room = await s.db.room.findUniqueOrThrow({ where: { code } });
    const promptId = (JSON.parse(room.promptIds) as string[])[0]!;
    const { answers } = getPrompt(promptId);
    const same = answers[0]!;
    await s.actOnRoom(host, code, { type: "answer", text: same.text, giveUp: false });
    const waiting = await s.viewRoom(guest, code);
    expect(waiting).toMatchObject({ phase: "answer", answers: [], examples: null });
    expect(JSON.stringify(waiting)).not.toContain(host.id);
    await s.actOnRoom(guest, code, { type: "answer", text: same.aliases[0] ?? same.text, giveUp: false });

    const revealed = await s.viewRoom(guest, code);
    expect(revealed.phase).toBe("reveal");
    expect(revealed.answers.map((a) => [a.collided, a.points])).toEqual([[true, 5], [true, 5]]);
    expect(revealed.players.map((p) => p.score)).toEqual([5, 5]);

    await Promise.all([1, 2, 3].map(() => s.actOnRoom(host, code, { type: "next" })));
    expect((await s.viewRoom(host, code)).roundIndex).toBe(1);
  });

  it("times out silent players, finishes, and rematches", async () => {
    const [host, guest] = [await newPlayer(), await newPlayer()];
    const { code } = await s.createRoom(host, { kind: "projector", hostName: "x", rounds: 3, seconds: 20, names: [] });
    await s.joinRoom(guest, code, "Cy");
    await s.actOnRoom(host, code, { type: "start" });
    for (let round = 0; round < 3; round++) {
      await s.db.room.update({ where: { code }, data: { phaseEndsAt: new Date(Date.now() - 5000) } });
      const views = await Promise.all([s.viewRoom(host, code), s.viewRoom(guest, code)]);
      expect(views.map((v) => v.phase)).toEqual(["reveal", "reveal"]);
      await s.actOnRoom(host, code, { type: "next" });
    }
    expect((await s.viewRoom(guest, code)).phase).toBe("finished");
    await s.actOnRoom(host, code, { type: "rematch" });
    expect(await s.viewRoom(guest, code)).toMatchObject({ phase: "lobby", roundIndex: 0 });
  });

  it("passes one device around the table", async () => {
    const host = await newPlayer();
    const { code } = await s.createRoom(host, { kind: "pass", hostName: "x", rounds: 3, seconds: 20, names: ["Ana", "Ben", "Cy"] });
    await s.actOnRoom(host, code, { type: "start" });
    for (const name of ["Ana", "Ben", "Cy"]) {
      const ready = await s.viewRoom(host, code);
      expect([ready.phase, ready.players.find((p) => p.id === ready.turnId)?.name, ready.prompt]).toEqual(["ready", name, null]);
      await s.actOnRoom(host, code, { type: "turn" });
      await s.actOnRoom(host, code, { type: "answer", text: "", giveUp: true });
    }
    expect((await s.viewRoom(host, code)).phase).toBe("reveal");
  });
});
