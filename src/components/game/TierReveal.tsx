"use client";

import { animate, motion, useReducedMotion } from "framer-motion";
import { useEffect, useState } from "react";
import { TIERS, type TierId } from "@/lib/scoring";
import { Gem } from "../ui/Gem";

export function formatShare(share: number): string {
  const percent = share * 100;
  return `${percent < 1 ? percent.toFixed(2) : percent < 10 ? percent.toFixed(1) : Math.round(percent)}%`;
}

/** Shards per tier: rarer answers break more glass. */
const SHARDS: Partial<Record<TierId, number>> = { STATE: 8, ICDC: 14, DECAILLION: 26 };

export function TierReveal({ tier, points, bonus }: { tier: TierId; points: number; bonus: number }) {
  const { label, color } = TIERS[tier];
  const total = points + bonus;
  const shards = useReducedMotion() ? 0 : (SHARDS[tier] ?? 0);
  const [shown, setShown] = useState(0);
  useEffect(() => {
    const controls = animate(0, total, { duration: 0.7, ease: "easeOut", onUpdate: (value) => setShown(Math.round(value)) });
    return () => controls.stop();
  }, [total]);

  return (
    <div className="relative flex items-center gap-5">
      <div className="relative">
        <motion.div initial={{ scale: 0.3, rotate: -35, opacity: 0 }} animate={{ scale: 1, rotate: 0, opacity: 1 }} transition={{ type: "spring", stiffness: 220, damping: 13 }}>
          <Gem className="h-16 w-18 sm:h-20 sm:w-22" color={color} />
        </motion.div>
        {Array.from({ length: shards }, (_, i) => {
          const angle = (i / shards) * Math.PI * 2;
          const reach = 90 + (i % 3) * 45;
          return (
            <motion.span
              key={i} aria-hidden="true" className="absolute top-1/2 left-1/2 size-2.5"
              style={{ background: i % 3 ? color : "#fff", clipPath: "polygon(50% 0, 100% 100%, 0 70%)" }}
              initial={{ x: 0, y: 0, opacity: 1, scale: 1 }}
              animate={{ x: Math.cos(angle) * reach, y: Math.sin(angle) * reach, opacity: 0, rotate: 200, scale: 0.4 }}
              transition={{ duration: 0.9 + (i % 4) * 0.12, ease: "easeOut", delay: 0.1 }}
            />
          );
        })}
      </div>
      <div>
        <p className="display text-2xl sm:text-4xl">{label}</p>
        <p className="mt-1.5 text-mist">
          <span className="numeral text-xl text-ice">+{shown}</span>
          {bonus > 0 ? ` including a ${bonus}-point streak bonus` : " points"}
        </p>
      </div>
    </div>
  );
}
