"use client";

import { Check } from "lucide-react";
import type { RoomView } from "@/lib/dto";
import { AnswerPanel } from "../game/AnswerPanel";
import { Timer } from "../game/Timer";
import { Button } from "../ui/Button";
import { ClusterTag } from "../ui/ClusterTag";

export function RoomPlay({ room, endsAt, message, busy, onAnswer, onTurn }: {
  room: RoomView; endsAt: number | null; message: { id: number; text: string } | null; busy: boolean;
  onAnswer: (text: string, giveUp: boolean) => void; onTurn: () => void;
}) {
  const turn = room.players.find((player) => player.id === room.turnId);
  if (room.phase === "ready" || !room.prompt) {
    return (
      <div className="mx-auto max-w-xl pt-16 text-center">
        <p className="text-mist">Round {room.roundIndex + 1} of {room.totalRounds}</p>
        <h1 className="display mt-3 text-5xl sm:text-6xl">Pass to {turn?.name}</h1>
        <p className="mt-5 text-lg text-mist">Everyone else, look away. The clock starts when {turn?.name} taps the button.</p>
        <Button className="mt-8 text-lg" disabled={busy} onClick={onTurn} autoFocus>I&apos;m {turn?.name}, go</Button>
      </div>
    );
  }

  const hosting = room.kind === "projector" && !room.meId;
  const locked = room.mine?.locked ?? false;
  const done = room.players.filter((player) => player.done).length;
  return (
    <div className={hosting ? "" : "mx-auto max-w-3xl"}>
      <div className="mb-6 flex flex-wrap items-center justify-between gap-4 text-sm">
        <span className="font-semibold">Round {room.roundIndex + 1} of {room.totalRounds}{turn && `, ${turn.name}'s turn`}</span>
        <ClusterTag cluster={room.prompt.cluster} />
      </div>
      <h1 className={`display ${hosting ? "text-5xl sm:text-7xl lg:text-8xl" : "text-3xl sm:text-5xl"}`} data-testid="prompt" aria-live="polite">{room.prompt.text}</h1>

      <div className="mt-8">
        {hosting || locked ? (
          <>
            {endsAt !== null && <Timer endsAt={endsAt} seconds={room.seconds} large={hosting} />}
            {locked && <p className="mt-8 text-xl font-semibold" role="status">Answer in. Waiting for the others.</p>}
          </>
        ) : endsAt !== null && (
          <AnswerPanel
            key={`${room.roundIndex}:${room.turnId}`} endsAt={endsAt} seconds={room.seconds} label="Your answer" placeholder="Type any valid answer"
            message={message} attemptsLeft={room.mine?.attemptsLeft ?? 0} busy={busy} onSubmit={onAnswer}
          />
        )}
      </div>

      <p className="mt-8 text-sm text-mist">{done} of {room.players.length} locked in</p>
      <ul className="mt-3 flex flex-wrap gap-2">
        {room.players.map((player) => (
          <li key={player.id} className={`flex items-center gap-2 rounded px-3 py-1.5 ${hosting ? "text-lg" : "text-sm"} ${player.done ? "bg-royal text-white" : "bg-ridge/60 text-mist"}`}>
            {player.done && <Check aria-label="Locked in" className="size-4" />}{player.name}
          </li>
        ))}
      </ul>
    </div>
  );
}
