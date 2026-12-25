"use client";

import { motion } from "framer-motion";
import { rankFor } from "@/lib/scoring";

export function RankBar({ before, after }: { before: number; after: number }) {
  const rank = rankFor(after);
  const old = rankFor(before);
  const from = old.level === rank.level ? old.progress : 0;
  return (
    <div>
      <div className="flex flex-wrap items-baseline justify-between gap-x-4">
        <span className="font-bold">{rank.label}{rank.level > old.level && <span className="ml-2 whitespace-nowrap text-gold">Rank up!</span>}</span>
        <span className="text-sm text-mist">{rank.next ? `${rank.next.at - after} XP to ${rank.next.label}` : "Top rank"}</span>
      </div>
      <div className="mt-2 h-2 overflow-hidden rounded-full bg-ridge">
        <motion.div
          className="h-full rounded-full bg-gold" initial={{ width: `${from * 100}%` }} animate={{ width: `${rank.progress * 100}%` }}
          transition={{ duration: 1, delay: 0.4 }}
        />
      </div>
    </div>
  );
}
