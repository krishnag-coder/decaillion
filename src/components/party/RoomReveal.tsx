"use client";

import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import type { RoomView } from "@/lib/dto";
import { TIERS } from "@/lib/scoring";
import { formatShare } from "../game/TierReveal";
import { Button } from "../ui/Button";
import { Gem } from "../ui/Gem";
import { Standings } from "./Standings";

export function RoomReveal({ room, busy, onNext }: { room: RoomView; busy: boolean; onNext: () => void }) {
  const names = new Map(room.players.map((player) => [player.id, player.name]));
  const answered = new Map(room.answers.map((answer) => [answer.playerId, answer]));
  const rows = room.players
    .map((player) => ({ id: player.id, answer: answered.get(player.id) }))
    .sort((a, b) => (b.answer?.points ?? 0) - (a.answer?.points ?? 0) || (b.answer?.base ?? 0) - (a.answer?.base ?? 0));
  const last = room.roundIndex + 1 >= room.totalRounds;

  return (
    <div data-testid="room-reveal">
      <p className="text-sm font-semibold">Round {room.roundIndex + 1} of {room.totalRounds}</p>
      <h1 className="display mt-2 text-2xl sm:text-4xl">{room.prompt?.text}</h1>
      <div className="mt-8 grid gap-12 lg:grid-cols-[1.6fr_1fr]">
        <ul>
          {rows.map(({ id, answer }, index) => (
            <motion.li
              key={id} initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: Math.min(index, 8) * 0.12 }}
              className="grid grid-cols-[auto_1fr_auto] items-center gap-4 border-b border-ice/10 py-3.5"
            >
              <Gem className="h-7 w-7.5" color={TIERS[answer?.tier ?? "MISS"].color} />
              <span className="min-w-0">
                <span className="text-sm text-mist">{names.get(id)}</span>
                <span className="block text-xl font-bold wrap-anywhere">{answer?.text ?? "No answer"}</span>
                <span className="text-sm text-mist">
                  {TIERS[answer?.tier ?? "MISS"].label}{answer?.share != null && `, ${formatShare(answer.share)} of players`}
                </span>
                {answer?.collided && <span className="block text-sm font-bold text-coral">Collision: {answer.base} cut to {answer.points}</span>}
              </span>
              <span className="numeral text-3xl">{answer?.points ?? 0}</span>
            </motion.li>
          ))}
        </ul>
        <div className="space-y-10">
          <Standings players={room.players} meId={room.meId} />
          {room.examples?.rare && (
            <section>
              <h2 className="font-bold">A rare one: {room.examples.rare.text}</h2>
              <p className="text-mist">{room.examples.rare.definition}</p>
            </section>
          )}
          {room.isHost
            ? <Button disabled={busy} onClick={onNext}>{last ? "Final standings" : "Next round"} <ArrowRight aria-hidden="true" className="size-5" /></Button>
            : <p className="text-mist">{room.kind === "online" ? "The next round starts on its own." : "The host starts the next round."}</p>}
        </div>
      </div>
    </div>
  );
}
