"use client";

import { motion } from "framer-motion";
import type { RoomView } from "@/lib/dto";

export const placed = (players: RoomView["players"]) => {
  const sorted = [...players].sort((a, b) => b.score - a.score);
  return sorted.map((player) => ({ ...player, place: sorted.findIndex((other) => other.score === player.score) + 1 }));
};

export function Standings({ players, meId }: { players: RoomView["players"]; meId: string | null }) {
  return (
    <section>
      <h2 className="text-xl font-bold">Standings</h2>
      <ol className="mt-3 space-y-2.5">
        {placed(players).map((player) => (
          <motion.li layout key={player.id} className={`flex gap-3 text-lg ${player.id === meId ? "font-bold" : ""}`}>
            <span className="numeral w-6 text-mist">{player.place}</span>
            <span className="min-w-0 flex-1 truncate">{player.name}{player.id === meId && " (you)"}</span>
            <span className="numeral">{player.score}</span>
          </motion.li>
        ))}
      </ol>
    </section>
  );
}
