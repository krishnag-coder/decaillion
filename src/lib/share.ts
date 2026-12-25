import { CLUSTERS } from "./clusters";
import { dailyNumber } from "./daily";
import type { Scorecard } from "./dto";
import { stageFor, TIERS } from "./scoring";

const TITLES: Record<Scorecard["mode"], string> = {
  daily: "Daily Dive",
  blitz: "Boardroom Rapid-Fire",
  reverse: "Un-DECAillion",
  gauntlet: "Cluster Gauntlet",
  study: "Study Dive",
};

const PER_LINE = 7;

/** Spoiler-free text for Discord, Instagram or Remind: no answers, only tiers. */
export function shareText(card: Scorecard, url?: string): string {
  const tiers = card.mode === "blitz" ? card.entries.map((entry) => entry.tier) : card.rounds.map((round) => round.tier);
  const squares = tiers.map((tier) => TIERS[tier].emoji);
  const grid: string[] = [];
  for (let i = 0; i < squares.length; i += PER_LINE) grid.push(squares.slice(i, i + PER_LINE).join(""));

  const number = card.dailyDate ? ` #${dailyNumber(card.dailyDate)}` : "";
  const tag = card.mode === "daily" ? "All clusters" : card.cluster ? CLUSTERS[card.cluster].name : "Mixed clusters";
  const streak = card.mode === "daily" && card.dailyStreak > 1 ? ` · 🔥 ${card.dailyStreak}` : "";
  return [
    `DECAILLION ${TITLES[card.mode]}${number}`,
    ...grid,
    `${card.score} pts · ${stageFor(card.score).label}${streak}`,
    `[${tag}]`,
    ...(url ? [url] : []),
  ].join("\n");
}

/** Clipboard API needs HTTPS or localhost; phones on a LAN address use the fallback. */
export async function copyText(text: string): Promise<boolean> {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    const area = document.createElement("textarea");
    area.value = text;
    area.style.position = "fixed";
    area.style.opacity = "0";
    // Inside an open dialog, elements outside it are inert and cannot be selected.
    (document.querySelector("dialog[open]") ?? document.body).append(area);
    area.select();
    const copied = document.execCommand("copy");
    area.remove();
    return copied;
  }
}
