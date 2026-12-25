"use client";

import { motion } from "framer-motion";
import { Trophy } from "lucide-react";
import { useEffect } from "react";
import { descentDepth, GLASS_SCORE, nextStage, stageFor, STAGES } from "@/lib/scoring";
import { Gem } from "../ui/Gem";

const spring = { type: "spring", stiffness: 55, damping: 14 } as const;

/** The dive: a vertical shaft on wide screens, a slim track on phones. Also darkens the page with depth. */
export function DescentMeter({ score, className = "" }: { score: number; className?: string }) {
  const depth = descentDepth(score);
  const stage = stageFor(score);
  const next = nextStage(score);
  const won = score >= GLASS_SCORE;

  useEffect(() => {
    document.documentElement.style.setProperty("--depth", String(depth));
    return () => void document.documentElement.style.removeProperty("--depth");
  }, [depth]);

  const label = next ? `${next.at - score} pts to ${next.label}` : "You reached the glass";
  return (
    <div
      role="progressbar" aria-label="Diamond Descent" aria-valuemin={0} aria-valuemax={GLASS_SCORE}
      aria-valuenow={Math.min(score, GLASS_SCORE)} aria-valuetext={`${score} points, ${stage.label}. ${label}`}
      className={className}
    >
      {/* Phone */}
      <div className="lg:hidden">
        <div className="flex items-baseline justify-between text-sm">
          <span className="font-semibold">{stage.label}</span>
          <span className="text-mist">{label}</span>
        </div>
        <div className="relative mt-3 mr-7 h-1.5 rounded-full bg-ridge">
          <motion.div className="h-full rounded-full bg-cyan" initial={false} animate={{ width: `${depth * 100}%` }} transition={spring} />
          <motion.div className="absolute top-1/2 -mt-2.5 -ml-3" initial={false} animate={{ left: `${depth * 100}%` }} transition={spring}>
            <Gem className="h-5 w-6" color="#0A8FD0" />
          </motion.div>
          <Trophy aria-hidden="true" className={`absolute top-1/2 -right-7 size-5 -translate-y-1/2 ${won ? "text-gold" : "text-mist"}`} />
        </div>
      </div>

      {/* Desktop */}
      <div className="hidden h-[min(38rem,calc(100dvh-8rem))] flex-col lg:sticky lg:top-8 lg:flex">
        <p className="numeral text-5xl">{score}</p>
        <p className="mt-1 text-sm text-mist">{label}</p>
        <div className="relative mt-8 mb-3 flex-1">
          <div className="absolute inset-y-0 left-3 w-1.5 rounded-full bg-ridge">
            <motion.div
              className="w-full rounded-full bg-linear-to-b from-royal to-cyan" initial={false}
              animate={{ height: `${depth * 100}%` }} transition={spring}
            />
          </div>
          {STAGES.map((entry, index) => {
            const reached = score >= entry.at;
            const isGlass = entry.at === GLASS_SCORE;
            return (
              <div
                key={entry.at} className="absolute left-0 flex w-full -translate-y-1/2 items-center"
                style={{ top: `${(index / (STAGES.length - 1)) * 100}%` }}
              >
                <span aria-hidden="true" className={`ml-2.5 size-2.5 rotate-45 ${reached ? "bg-cyan" : "bg-[#3b4f80]"}`} />
                <span className={`ml-6 text-sm ${entry === stage ? "font-bold" : reached ? "" : "text-mist"}`}>
                  {isGlass && <Trophy aria-hidden="true" className={`mr-1.5 inline size-4 ${won ? "text-gold" : ""}`} />}
                  {entry.label}
                </span>
                <span className="numeral ml-auto text-xs text-mist">{entry.at}</span>
              </div>
            );
          })}
          <motion.div className="absolute left-0 -mt-3.5" initial={false} animate={{ top: `${depth * 100}%` }} transition={spring}>
            <Gem className="h-7 w-7.5 drop-shadow-[0_0_14px_rgb(0_180_216/0.8)]" color="#0A8FD0" />
          </motion.div>
        </div>
      </div>
    </div>
  );
}
