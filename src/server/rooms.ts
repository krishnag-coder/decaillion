import { DECA_PROMPTS, getPrompt } from "@/data/decaPrompts";
import type { Player, Room, RoomAnswer, RoomPlayer } from "@/generated/prisma/client";
import type { Cluster } from "@/lib/clusters";
import { shuffle } from "@/lib/daily";
import type { RoomKind, RoomPhase, RoomView } from "@/lib/dto";
import { applyCollisions, GRACE_MS, MAX_ATTEMPTS, TIERS, tierForShare, type TierId } from "@/lib/scoring";
import { db } from "./db";
import { GameError } from "./http";
import { grantBadges } from "./player";
import { countAnswer, countPlay, examplesFor, shareOf, validator } from "./rarity";

/** No vowels or look-alikes: easy to read off a projector and never spells a word. */
const CODE_ALPHABET = "BCDFGHJKMNPQRSTVWXZ23456789";
const MAX_PLAYERS = 40;
const REVEAL_SECONDS = 20;
const HERE_MS = 12_000;

type FullRoom = Room & { players: RoomPlayer[]; answers: RoomAnswer[] };

export interface NewRoom {
  kind: RoomKind;
  hostName: string;
  cluster?: Cluster | undefined;
  rounds: number;
  seconds: number;
  /** Pass-and-play seats. */
  names: string[];
}

const promptIdsOf = (room: Pick<Room, "promptIds">): string[] => JSON.parse(room.promptIds) as string[];

function pickPrompts(cluster: Cluster | null | undefined, rounds: number, avoid: string[] = []): string[] {
  const pool = DECA_PROMPTS.filter((prompt) => !cluster || prompt.cluster === cluster).map((prompt) => prompt.id);
  const mixed = shuffle(pool, Math.random);
  return [...mixed.filter((id) => !avoid.includes(id)), ...mixed.filter((id) => avoid.includes(id))].slice(0, rounds);
}

export async function createRoom(host: Player, input: NewRoom): Promise<{ code: string }> {
  if (input.kind === "pass") {
    if (input.names.length < 2) throw new GameError(400, "Add at least two players.");
    if (new Set(input.names.map((name) => name.toLowerCase())).size !== input.names.length) {
      throw new GameError(400, "Give each player a different name.");
    }
  }
  await db.room.deleteMany({ where: { createdAt: { lt: new Date(Date.now() - 86_400_000) } } });

  const seats =
    input.kind === "pass" ? input.names.map((name, seat) => ({ name, seat }))
    : input.kind === "online" ? [{ name: input.hostName, seat: 0, playerId: host.id }]
    : [];
  for (let attempt = 0; attempt < 8; attempt++) {
    const bytes = crypto.getRandomValues(new Uint8Array(5));
    const code = Array.from(bytes, (byte) => CODE_ALPHABET[byte % CODE_ALPHABET.length]).join("");
    if (await db.room.findUnique({ where: { code } })) continue;
    await db.room.create({
      data: {
        code,
        kind: input.kind,
        hostId: host.id,
        cluster: input.cluster ?? null,
        seconds: input.seconds,
        promptIds: JSON.stringify(pickPrompts(input.cluster, input.rounds)),
        players: { create: seats },
      },
    });
    return { code };
  }
  throw new GameError(503, "Could not create a room code. Try again.");
}

async function loadRoom(code: string): Promise<FullRoom> {
  const room = await db.room.findUnique({
    where: { code: code.toUpperCase() },
    include: { players: { orderBy: { seat: "asc" } }, answers: true },
  });
  if (!room) throw new GameError(404, "No room with that code. Check it and try again.");
  return room;
}

export async function joinRoom(player: Player, code: string, name: string): Promise<void> {
  const room = await loadRoom(code);
  if (room.kind === "pass") throw new GameError(409, "That room is playing on one device.");
  const seat = room.players.find((p) => p.playerId === player.id);
  if (room.players.some((p) => p.id !== seat?.id && p.name.toLowerCase() === name.toLowerCase())) {
    throw new GameError(409, "Someone in this room already has that name.");
  }
  if (seat) {
    await db.roomPlayer.update({ where: { id: seat.id }, data: { name, lastSeenAt: new Date() } });
    return;
  }
  if (room.phase === "finished") throw new GameError(409, "That game is over.");
  if (room.players.length >= MAX_PLAYERS) throw new GameError(409, "That room is full.");
  await db.$transaction(async (tx) => {
    const last = await tx.roomPlayer.findFirst({ where: { roomId: room.id }, orderBy: { seat: "desc" } });
    await tx.roomPlayer.create({ data: { roomId: room.id, playerId: player.id, name, seat: (last?.seat ?? -1) + 1 } });
  });
}

const isLocked = (room: FullRoom, seatId: string): boolean =>
  room.answers.some((a) => a.roundIndex === room.roundIndex && a.roomPlayerId === seatId && a.locked);

/** Move the room forward if its clock ran out or everyone has answered. Called on every read. */
async function advance(room: FullRoom): Promise<FullRoom> {
  const now = Date.now();
  const expired = room.phaseEndsAt !== null && now > room.phaseEndsAt.getTime() + (room.phase === "answer" ? GRACE_MS : 0);

  if (room.phase === "answer") {
    if (room.kind === "pass") {
      const seat = room.players.find((p) => p.seat === room.turnSeat);
      if (!expired && !(seat && isLocked(room, seat.id))) return room;
      const next = room.players.find((p) => p.seat > (room.turnSeat ?? -1));
      if (next) {
        await move(room, { phase: "ready", turnSeat: next.seat, phaseEndsAt: null });
        return loadRoom(room.code);
      }
      await reveal(room);
      return loadRoom(room.code);
    }
    if (!expired && !(room.players.length > 0 && room.players.every((p) => isLocked(room, p.id)))) return room;
    await reveal(room);
    return loadRoom(room.code);
  }
  if (room.phase === "reveal" && expired) {
    await nextRound(room);
    return loadRoom(room.code);
  }
  return room;
}

/** Guarded phase change: only succeeds from the state this request read. */
async function move(room: Room, data: Partial<Pick<Room, "phase" | "roundIndex" | "turnSeat" | "phaseEndsAt">>): Promise<boolean> {
  const { count } = await db.room.updateMany({
    where: { id: room.id, phase: room.phase, roundIndex: room.roundIndex, turnSeat: room.turnSeat },
    data,
  });
  return count === 1;
}

async function reveal(room: FullRoom): Promise<void> {
  const promptId = promptIdsOf(room)[room.roundIndex]!;
  await db.$transaction(async (tx) => {
    const { count } = await tx.room.updateMany({
      where: { id: room.id, phase: "answer", roundIndex: room.roundIndex, turnSeat: room.turnSeat },
      data: {
        phase: "reveal",
        turnSeat: null,
        // Online rooms move on by themselves; a projector or shared device waits for the host.
        phaseEndsAt: room.kind === "online" ? new Date(Date.now() + REVEAL_SECONDS * 1000) : null,
      },
    });
    if (count === 0) return;
    const answers = await tx.roomAnswer.findMany({ where: { roomId: room.id, roundIndex: room.roundIndex } });
    for (const { id, points, collided, roomPlayerId } of applyCollisions(answers.map((a) => ({ ...a, id: String(a.id) })))) {
      await tx.roomAnswer.update({ where: { id: Number(id) }, data: { points, collided, locked: true } });
      if (points > 0) await tx.roomPlayer.update({ where: { id: roomPlayerId }, data: { score: { increment: points } } });
    }
    if (answers.length > 0) await countPlay(tx, promptId, answers.length);
    for (const { text } of answers) {
      const match = text ? validator.validate(promptId, text) : null;
      if (match?.ok) await countAnswer(tx, promptId, match);
    }
  });
}

/** State for the start of a round: a hand-off screen when sharing a device, otherwise straight to the clock. */
function openingState(room: FullRoom, roundIndex: number) {
  return room.kind === "pass"
    ? { phase: "ready", roundIndex, turnSeat: room.players[0]!.seat, phaseEndsAt: null }
    : { phase: "answer", roundIndex, turnSeat: null, phaseEndsAt: new Date(Date.now() + room.seconds * 1000) };
}

async function nextRound(room: FullRoom): Promise<void> {
  if (room.roundIndex + 1 < promptIdsOf(room).length) {
    await move(room, openingState(room, room.roundIndex + 1));
    return;
  }
  if (await move(room, { phase: "finished", phaseEndsAt: null })) await awardParty(room);
}

async function awardParty(room: FullRoom): Promise<void> {
  const top = Math.max(...room.players.map((p) => p.score));
  await db.$transaction(async (tx) => {
    for (const seat of room.players) {
      if (!seat.playerId) continue;
      await tx.player.update({ where: { id: seat.playerId }, data: { xp: { increment: Math.round(seat.score / 2) + 25 } } });
      if (seat.score === top && top > 0 && room.players.length > 1) await grantBadges(tx, seat.playerId, ["glass-party"]);
    }
  });
}

export type RoomAction =
  | { type: "start" | "turn" | "next" | "rematch" | "leave" }
  | { type: "answer"; text: string; giveUp: boolean };

export async function actOnRoom(player: Player, code: string, action: RoomAction): Promise<{ message: string | null }> {
  const room = await advance(await loadRoom(code));
  if (action.type === "answer") return answerInRoom(player, room, action.text, action.giveUp);
  if (action.type === "leave") {
    await db.roomPlayer.deleteMany({ where: { roomId: room.id, playerId: player.id } });
    return { message: null };
  }

  if (room.hostId !== player.id) throw new GameError(403, "Only the host can do that.");
  switch (action.type) {
    case "start": {
      const needed = room.kind === "projector" ? 1 : 2;
      if (room.players.length < needed) throw new GameError(409, needed === 1 ? "Wait for a player to join." : "You need at least two players.");
      if (room.phase === "lobby") await move(room, openingState(room, 0));
      break;
    }
    case "turn":
      if (room.phase === "ready") await move(room, { phase: "answer", phaseEndsAt: new Date(Date.now() + room.seconds * 1000) });
      break;
    case "next":
      if (room.phase === "reveal") await nextRound(room);
      break;
    case "rematch":
      if (room.phase === "finished") await rematch(room);
      break;
  }
  return { message: null };
}

async function rematch(room: FullRoom): Promise<void> {
  const played = promptIdsOf(room);
  await db.$transaction(async (tx) => {
    const { count } = await tx.room.updateMany({
      where: { id: room.id, phase: "finished" },
      data: {
        phase: "lobby", roundIndex: 0, turnSeat: null, phaseEndsAt: null,
        promptIds: JSON.stringify(pickPrompts(room.cluster as Cluster | null, played.length, played)),
      },
    });
    if (count === 0) return;
    await tx.roomAnswer.deleteMany({ where: { roomId: room.id } });
    await tx.roomPlayer.updateMany({ where: { roomId: room.id }, data: { score: 0 } });
  });
}

async function answerInRoom(player: Player, room: FullRoom, text: string, giveUp: boolean): Promise<{ message: string | null }> {
  if (room.phase !== "answer") return { message: "Time's up for this round." };
  const seat =
    room.kind === "pass"
      ? room.hostId === player.id ? room.players.find((p) => p.seat === room.turnSeat) : undefined
      : room.players.find((p) => p.playerId === player.id);
  if (!seat) throw new GameError(403, "You are not in this round.");
  if (isLocked(room, seat.id)) return { message: null };

  const promptId = promptIdsOf(room)[room.roundIndex]!;
  const match = validator.validate(promptId, text);
  if (!match.ok && !giveUp && match.reason !== "unknown") {
    return { message: match.reason === "empty" ? "Type an answer first." : "That repeats the prompt. Name one specific answer." };
  }
  const attempts = (room.answers.find((a) => a.roundIndex === room.roundIndex && a.roomPlayerId === seat.id)?.attempts ?? 0) + 1;
  const locked = match.ok || giveUp || attempts >= MAX_ATTEMPTS;
  const share = match.ok ? await shareOf(db, promptId, match) : null;
  const tier = share === null ? TIERS.MISS : tierForShare(share);
  const data = {
    attempts,
    locked,
    key: match.ok ? match.key : null,
    text: match.ok ? match.text : null,
    definition: match.ok ? match.definition : null,
    tier: tier.id,
    share,
    base: tier.points,
  };
  await db.roomAnswer.upsert({
    where: { roomId_roundIndex_roomPlayerId: { roomId: room.id, roundIndex: room.roundIndex, roomPlayerId: seat.id } },
    create: { roomId: room.id, roundIndex: room.roundIndex, roomPlayerId: seat.id, ...data },
    update: data,
  });
  if (locked) await advance(await loadRoom(room.code));
  return { message: locked ? null : `Not on the list. ${MAX_ATTEMPTS - attempts} ${MAX_ATTEMPTS - attempts === 1 ? "try" : "tries"} left.` };
}

export async function viewRoom(player: Player, code: string): Promise<RoomView> {
  const room = await advance(await loadRoom(code));
  const now = Date.now();
  const me = room.players.find((p) => p.playerId === player.id);
  if (me && now - me.lastSeenAt.getTime() > 4000) {
    await db.roomPlayer.updateMany({ where: { id: me.id }, data: { lastSeenAt: new Date(now) } });
  }

  const promptIds = promptIdsOf(room);
  const showPrompt = room.phase === "answer" || room.phase === "reveal";
  const prompt = showPrompt ? getPrompt(promptIds[room.roundIndex]!) : null;
  const current = room.answers.filter((a) => a.roundIndex === room.roundIndex);
  const mine = current.find((a) => a.roomPlayerId === me?.id);
  const turn = room.players.find((p) => p.seat === room.turnSeat);
  const turnAnswer = current.find((a) => a.roomPlayerId === turn?.id);
  const active = room.kind === "pass" ? (turn ? turnAnswer : undefined) : mine;

  return {
    code: room.code,
    kind: room.kind as RoomKind,
    phase: room.phase as RoomPhase,
    cluster: room.cluster as Cluster | null,
    seconds: room.seconds,
    roundIndex: room.roundIndex,
    totalRounds: promptIds.length,
    isHost: room.hostId === player.id,
    meId: me?.id ?? null,
    now,
    endsAt: room.phaseEndsAt?.getTime() ?? null,
    turnId: turn?.id ?? null,
    prompt: prompt ? { text: prompt.text, cluster: prompt.cluster } : null,
    players: room.players.map((p) => ({
      id: p.id,
      name: p.name,
      score: p.score,
      done: current.some((a) => a.roomPlayerId === p.id && a.locked),
      here: p.playerId === null || p.id === me?.id || now - p.lastSeenAt.getTime() < HERE_MS,
    })),
    mine: room.phase === "answer" ? { locked: active?.locked ?? false, attemptsLeft: MAX_ATTEMPTS - (active?.attempts ?? 0) } : null,
    // Answers stay on the server until the reveal so nobody can copy.
    answers: room.phase === "reveal"
      ? current.map((a) => ({
          playerId: a.roomPlayerId, text: a.text, tier: a.tier as TierId, share: a.share, base: a.base, points: a.points, collided: a.collided,
        }))
      : [],
    examples: room.phase === "reveal" && prompt ? await examplesFor(prompt.id, null, room.createdAt.getTime() + room.roundIndex) : null,
  };
}
