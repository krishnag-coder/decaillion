import type { TierId } from "./scoring";

/** All audio is synthesized with the Web Audio API. No files. */

const MUTE_KEY = "decaillion:muted";
let context: AudioContext | null = null;
let master: GainNode | null = null;
const listeners = new Set<() => void>();

export const isMuted = (): boolean => {
  try {
    return localStorage.getItem(MUTE_KEY) === "1";
  } catch {
    return false;
  }
};

export function setMuted(muted: boolean): void {
  try {
    localStorage.setItem(MUTE_KEY, muted ? "1" : "0");
  } catch {
    // Private browsing: the choice lasts for this page only.
  }
  if (master) master.gain.value = muted ? 0 : 0.4;
  listeners.forEach((listener) => listener());
}

export function onMuteChange(listener: () => void): () => void {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

function output(): { ctx: AudioContext; out: GainNode } | null {
  if (typeof window === "undefined" || isMuted()) return null;
  context ??= new AudioContext();
  if (!master) {
    master = context.createGain();
    master.connect(context.destination);
  }
  master.gain.value = 0.4;
  if (context.state === "suspended") void context.resume();
  return { ctx: context, out: master };
}

interface Note {
  freq: number;
  at?: number;
  length?: number;
  type?: OscillatorType;
  volume?: number;
  slideTo?: number;
}

function play(notes: Note[]): void {
  const audio = output();
  if (!audio) return;
  const { ctx, out } = audio;
  for (const { freq, at = 0, length = 0.18, type = "sine", volume = 0.3, slideTo } of notes) {
    const start = ctx.currentTime + at;
    const oscillator = ctx.createOscillator();
    const gain = ctx.createGain();
    oscillator.type = type;
    oscillator.frequency.setValueAtTime(freq, start);
    if (slideTo) oscillator.frequency.exponentialRampToValueAtTime(slideTo, start + length);
    gain.gain.setValueAtTime(0.0001, start);
    gain.gain.exponentialRampToValueAtTime(volume, start + 0.012);
    gain.gain.exponentialRampToValueAtTime(0.0001, start + length);
    oscillator.connect(gain).connect(out);
    oscillator.start(start);
    oscillator.stop(start + length + 0.02);
  }
}

/** Glassy bell: a fundamental with two quiet, inharmonic partials. */
const bell = (freq: number, at: number, length = 0.7, volume = 0.22): Note[] => [
  { freq, at, length, volume },
  { freq: freq * 2.76, at, length: length * 0.5, volume: volume * 0.28 },
  { freq: freq * 5.4, at, length: length * 0.22, volume: volume * 0.12 },
];

const C5 = 523.25;
const step = (semitones: number): number => C5 * 2 ** (semitones / 12);

/** Each tier adds notes and climbs, so rarity is audible with eyes closed. */
const REVEALS: Record<TierId, () => Note[]> = {
  MISS: () => [{ freq: 196, slideTo: 98, length: 0.45, type: "triangle", volume: 0.3 }],
  COMMON: () => [{ freq: step(0), length: 0.16, type: "triangle" }],
  ASSOCIATE: () => [{ freq: step(0), length: 0.14, type: "triangle" }, { freq: step(4), at: 0.1, length: 0.22, type: "triangle" }],
  REGIONAL: () => [0, 4, 7].flatMap((n, i) => bell(step(n), i * 0.09, 0.45)),
  STATE: () => [0, 4, 7, 12].flatMap((n, i) => bell(step(n), i * 0.085, 0.65)),
  ICDC: () => [
    ...[0, 7, 12, 16, 19].flatMap((n, i) => bell(step(n), i * 0.08, 0.9)),
    { freq: step(-12), length: 1, type: "triangle", volume: 0.2 },
  ],
  DECAILLION: () => [
    { freq: 90, slideTo: 1400, length: 0.5, type: "sawtooth", volume: 0.07 },
    ...[0, 4, 7, 12, 16, 19, 24].flatMap((n, i) => bell(step(n), 0.42 + i * 0.07, 1.3)),
    ...[-12, -5, 0].map((n) => ({ freq: step(n), at: 0.9, length: 1.6, type: "triangle" as const, volume: 0.16 })),
  ],
};

export const sound = {
  tick: (urgent: boolean) =>
    play([{ freq: urgent ? 1180 : 760, length: urgent ? 0.07 : 0.035, type: "square", volume: urgent ? 0.09 : 0.035 }]),
  reveal: (tier: TierId) => play(REVEALS[tier]()),
  combo: (count: number) =>
    play(Array.from({ length: Math.min(count, 6) }, (_, i) => ({ freq: step(12 + i * 2), at: 0.5 + i * 0.055, length: 0.12, type: "triangle", volume: 0.16 }))),
  lock: (tier: TierId) => play(bell(step({ MISS: 0, COMMON: 0, ASSOCIATE: 2, REGIONAL: 5, STATE: 9, ICDC: 12, DECAILLION: 19 }[tier]), 0, 0.35)),
  reject: () => play([{ freq: 170, length: 0.12, type: "square", volume: 0.07 }]),
  start: () => play([{ freq: 880, slideTo: 220, length: 0.6, volume: 0.2 }, { freq: 110, length: 0.7, type: "triangle", volume: 0.2 }]),
  finish: () => play([0, 7, 12, 19].flatMap((n, i) => bell(step(n - 5), i * 0.14, 1.2))),
};
