"use client";

import { Check, Copy, Trophy, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { BADGES } from "@/lib/badges";
import type { Scorecard as Card } from "@/lib/dto";
import { GLASS_SCORE, stageFor, TIERS } from "@/lib/scoring";
import { copyText, shareText } from "@/lib/share";
import { Button } from "../ui/Button";
import { BadgeTile } from "./BadgeTile";
import { MasteryBars } from "./MasteryBars";
import { RankBar } from "./RankBar";
import { RarityCurve, type CurvePoint } from "./RarityCurve";

export const curveOf = (card: Card): CurvePoint[] =>
  card.mode === "blitz"
    ? card.entries.map((entry, i) => ({ label: `Answer ${i + 1}`, answer: entry.text, tier: entry.tier, points: entry.points }))
    : card.rounds.map((round) => ({ label: `Round ${round.index + 1}`, answer: round.answer ?? "No answer", tier: round.tier, points: round.points + round.bonus }));

export function Scorecard({ card, open, onClose }: { card: Card; open: boolean; onClose: () => void }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [copied, setCopied] = useState<"idle" | "yes" | "no">("idle");
  const won = card.score >= GLASS_SCORE;
  const points = curveOf(card);
  const badges = BADGES.filter((badge) => card.newBadges.includes(badge.id));
  // A localhost link is useless to anyone else.
  const url = typeof window === "undefined" || window.location.hostname === "localhost" ? undefined : window.location.origin;
  const text = shareText(card, url);

  useEffect(() => {
    if (open) dialog.current?.showModal();
    else dialog.current?.close();
  }, [open]);

  async function share() {
    setCopied((await copyText(text)) ? "yes" : "no");
    setTimeout(() => setCopied("idle"), 2500);
  }

  return (
    <dialog
      ref={dialog} onClose={onClose} aria-labelledby="scorecard-title"
      className="m-auto max-h-[94dvh] w-[min(54rem,calc(100vw-1.5rem))] overflow-y-auto rounded-lg border border-cyan/35 bg-hull p-0 text-ice"
    >
      <div className="relative bg-linear-to-br from-royal to-hull px-6 pt-7 pb-6 sm:px-9">
        <h2 id="scorecard-title" className="font-semibold">DECA Glass Scorecard</h2>
        <button type="button" onClick={onClose} aria-label="Close scorecard" className="absolute top-4 right-4 grid size-11 place-items-center rounded hover:bg-ice/10">
          <X aria-hidden="true" className="size-5" />
        </button>
        <div className="mt-3 flex flex-wrap items-end justify-between gap-6">
          <div>
            <p className="numeral text-7xl leading-none sm:text-8xl" data-testid="final-score">{card.score}</p>
            <p className="mt-2 flex items-center gap-2 text-lg font-bold">
              {won && <Trophy aria-hidden="true" className="size-5 text-gold" />}
              {won ? "Glass Winner" : `Reached ${stageFor(card.score).label}`}
            </p>
          </div>
          {card.mode !== "study" && (
            <div className="max-w-60">
              <p><span className="numeral text-3xl">Top {100 - card.percentile.value}%</span></p>
              <p className="text-sm text-[#c4d6ec]">
                Percentile {card.percentile.value}. Blends an expected score curve with {card.percentile.realScores} other real{" "}
                {card.percentile.realScores === 1 ? "game" : "games"} on this server.
              </p>
            </div>
          )}
        </div>
      </div>

      <div className="space-y-9 px-6 py-7 sm:px-9">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <pre className="font-sans text-sm leading-relaxed whitespace-pre-wrap" data-testid="share-text">{text}</pre>
          <Button onClick={share} className="w-52">
            {copied === "yes" ? <Check aria-hidden="true" className="size-5" /> : <Copy aria-hidden="true" className="size-5" />}
            <span aria-live="polite">{copied === "yes" ? "Copied" : copied === "no" ? "Copy failed" : "Copy share grid"}</span>
          </Button>
        </div>

        <RankBar before={card.xp.before} after={card.xp.after} />
        <p className="-mt-6 text-sm text-mist">
          +{card.xp.earned} XP{card.mode === "daily" && `, ${card.dailyStreak}-day streak`}{card.bestCombo > 1 && `, best run ${card.bestCombo} in a row`}
        </p>

        {badges.length > 0 && (
          <section>
            <h3 className="mb-4 font-bold">{badges.length === 1 ? "New badge" : "New badges"}</h3>
            <ul className="grid gap-4 sm:grid-cols-2">{badges.map((badge) => <BadgeTile key={badge.id} badge={badge} unlocked />)}</ul>
          </section>
        )}

        {points.length > 0 && <RarityCurve points={points} />}
        {card.mastery.length > 0 && (
          <MasteryBars mastery={card.mastery} title="Cluster mastery" note="Average points per answer this game, out of 100" />
        )}
        <AnswerTable card={card} />
      </div>
    </dialog>
  );
}

function AnswerTable({ card }: { card: Card }) {
  if (card.mode === "blitz" ? card.entries.length === 0 : card.rounds.length === 0) return null;
  const rows = card.mode === "blitz"
    ? card.entries.map((entry) => ({ prompt: entry.family, answer: entry.text, note: `${entry.multiplier}x`, tier: entry.tier, points: entry.points }))
    : card.rounds.map((round) => ({
        prompt: round.prompt, answer: round.answer ?? "No answer", note: round.definition, tier: round.tier, points: round.points + round.bonus,
      }));
  return (
    <section>
      <h3 className="font-bold">Your answers</h3>
      <table className="mt-3 w-full text-left text-sm">
        <thead className="sr-only"><tr><th>Answer</th><th>Tier</th><th>Points</th></tr></thead>
        <tbody>
          {rows.map((row, index) => (
            <tr key={index} className="border-t border-ice/10 align-top">
              <td className="py-3 pr-4">
                <span className="text-mist">{row.prompt}</span>
                <span className="block text-base font-semibold wrap-anywhere">{row.answer}</span>
                {row.note && <span className="text-mist">{row.note}</span>}
              </td>
              <td className="py-3 pr-4 whitespace-nowrap"><span aria-hidden="true">{TIERS[row.tier].emoji}</span><span className="ml-2 hidden sm:inline">{TIERS[row.tier].label}</span><span className="sr-only sm:hidden">{TIERS[row.tier].label}</span></td>
              <td className="numeral py-3 text-right text-base">{row.points}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </section>
  );
}
