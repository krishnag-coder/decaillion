"use client";

import { useState } from "react";
import { TIER_IDS, TIERS, type TierId } from "@/lib/scoring";

export interface CurvePoint {
  label: string;
  answer: string;
  tier: TierId;
  points: number;
}

/** Rows are evenly spaced tiers, so the axis is ordinal, not points. */
const AXIS: Record<TierId, string> = {
  MISS: "Miss", COMMON: "Textbook", ASSOCIATE: "Associate", REGIONAL: "Regional", STATE: "State", ICDC: "ICDC", DECAILLION: "DECAillion",
};
const heightOf = (tier: TierId): number => (TIER_IDS.indexOf(tier) / (TIER_IDS.length - 1)) * 100;

export function RarityCurve({ points }: { points: CurvePoint[] }) {
  const [active, setActive] = useState<number | null>(null);
  const xOf = (index: number): number => ((index + 0.5) / points.length) * 100;
  const line = points.map((point, i) => `${xOf(i)},${100 - heightOf(point.tier)}`).join(" ");
  const shown = active === null ? null : points[active];

  return (
    <figure>
      <figcaption className="font-bold">Rarity curve</figcaption>
      <p className="text-sm text-mist">Tier reached by each answer, in order</p>
      <div className="mt-5 grid grid-cols-[5.5rem_1fr]">
        <div className="relative h-44" aria-hidden="true">
          {TIER_IDS.map((tier) => (
            <span key={tier} className="absolute right-3 translate-y-1/2 text-xs text-mist" style={{ bottom: `${heightOf(tier)}%` }}>{AXIS[tier]}</span>
          ))}
        </div>
        <div className="relative h-44" onPointerLeave={() => setActive(null)}>
          {TIER_IDS.map((tier) => (
            <span key={tier} aria-hidden="true" className="absolute inset-x-0 h-px bg-ice/8" style={{ bottom: `${heightOf(tier)}%` }} />
          ))}
          <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="absolute inset-0 size-full overflow-visible" aria-hidden="true">
            <polygon points={`${xOf(0)},100 ${line} ${xOf(points.length - 1)},100`} fill="var(--color-cyan)" opacity="0.1" />
            <polyline points={line} fill="none" stroke="var(--color-cyan)" strokeWidth="2" strokeLinejoin="round" strokeLinecap="round" vectorEffect="non-scaling-stroke" />
          </svg>
          {active !== null && <span aria-hidden="true" className="absolute inset-y-0 w-px bg-ice/30" style={{ left: `${xOf(active)}%` }} />}
          {points.map((point, index) => (
            <button
              key={index} type="button" className="absolute inset-y-0 -translate-x-1/2 cursor-default rounded"
              style={{ left: `${xOf(index)}%`, width: `${100 / points.length}%` }}
              aria-label={`${point.label}: ${point.answer}, ${TIERS[point.tier].label}, ${point.points} points`}
              onPointerEnter={() => setActive(index)} onFocus={() => setActive(index)} onBlur={() => setActive(null)}
            >
              <span
                className={`absolute left-1/2 size-3.5 -translate-x-1/2 translate-y-1/2 rounded-full border-2 border-hull bg-cyan ${active === index ? "scale-140" : ""}`}
                style={{ bottom: `${heightOf(point.tier)}%` }}
              />
            </button>
          ))}
          {shown && active !== null && (
            <div
              className="panel pointer-events-none absolute z-10 w-48 bg-abyss! p-3 text-sm shadow-xl"
              style={{ top: 0, ...(xOf(active) > 50 ? { right: `${104 - xOf(active)}%` } : { left: `${xOf(active) + 4}%` }) }}
            >
              <p className="font-bold">{shown.points} pts</p>
              <p className="wrap-break-word">{shown.answer}</p>
              <p className="text-mist">{shown.label}, {TIERS[shown.tier].label}</p>
            </div>
          )}
        </div>
      </div>
    </figure>
  );
}
