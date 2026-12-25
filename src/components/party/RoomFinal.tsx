"use client";

import { motion } from "framer-motion";
import { Trophy } from "lucide-react";
import type { RoomView } from "@/lib/dto";
import { Button } from "../ui/Button";
import { placed, Standings } from "./Standings";

const list = new Intl.ListFormat("en", { type: "conjunction" });

export function RoomFinal({ room, busy, onRematch, onLeave }: { room: RoomView; busy: boolean; onRematch: () => void; onLeave: () => void }) {
  const winners = placed(room.players).filter((player) => player.place === 1 && player.score > 0);
  return (
    <div className="grid gap-12 pt-6 lg:grid-cols-[1.6fr_1fr] lg:pt-14" data-testid="room-final">
      <div>
        <motion.div initial={{ scale: 0.4, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ type: "spring", stiffness: 160, damping: 12 }} className="w-fit">
          <Trophy aria-hidden="true" className="size-20 text-gold" strokeWidth={1.4} />
        </motion.div>
        <h1 className="display mt-6 text-5xl break-words sm:text-7xl">
          {winners.length === 0 ? "No glass this time." : winners.length === 1 ? `${winners[0]!.name} takes the glass.` : `${list.format(winners.map((w) => w.name))} share the glass.`}
        </h1>
        <div className="mt-9 flex flex-wrap gap-3">
          {room.isHost && <Button disabled={busy} onClick={onRematch}>Rematch, new prompts</Button>}
          <Button look="quiet" disabled={busy} onClick={onLeave}>Leave room</Button>
        </div>
        {!room.isHost && <p className="mt-4 text-mist">Stay here if the host wants a rematch.</p>}
      </div>
      <Standings players={room.players} meId={room.meId} />
    </div>
  );
}
