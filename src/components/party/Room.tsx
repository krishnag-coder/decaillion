"use client";

import { useRouter } from "next/navigation";
import { useCallback, useEffect, useRef } from "react";
import { sound } from "@/lib/sound";
import { ButtonLink } from "../ui/Button";
import { Notice } from "../ui/Notice";
import { JoinForm } from "./JoinForm";
import { RoomFinal } from "./RoomFinal";
import { RoomLobby } from "./RoomLobby";
import { RoomPlay } from "./RoomPlay";
import { RoomReveal } from "./RoomReveal";
import { useRoom } from "./useRoom";

export function Room({ code, lan }: { code: string; lan: string | null }) {
  const { room, endsAt, error, message, busy, act, join } = useRoom(code);
  const router = useRouter();
  const phase = room ? `${room.phase}:${room.roundIndex}` : null;
  const lastPhase = useRef(phase);
  const answer = useCallback((text: string, giveUp: boolean) => void act({ type: "answer", text, giveUp }), [act]);

  useEffect(() => {
    if (!room || lastPhase.current === phase) return;
    const first = lastPhase.current === null;
    lastPhase.current = phase;
    if (first) return;
    if (room.phase === "answer") sound.start();
    if (room.phase === "finished") sound.finish();
    if (room.phase === "reveal") {
      const best = [...room.answers].sort((a, b) => b.base - a.base)[0];
      const mine = room.answers.find((entry) => entry.playerId === room.meId) ?? (room.meId ? undefined : best);
      sound.reveal(mine?.tier ?? "MISS");
    }
  }, [phase, room]);

  if (!room) {
    return error
      ? <div className="pt-10"><Notice message={error} /><p className="mt-6 text-center"><ButtonLink href="/party" look="quiet">Back to Glass Party</ButtonLink></p></div>
      : <p className="pt-10 text-mist">Opening the room…</p>;
  }
  const spectator = !room.meId && !room.isHost;
  if (spectator && room.kind !== "pass" && room.phase !== "finished") return <JoinForm code={room.code} onJoin={join} />;
  if (spectator && room.kind === "pass") return <div className="pt-10"><Notice message="This room is being played on one device." /></div>;

  return (
    <>
      {error && <p role="status" className="mb-4 text-sm text-gold">Reconnecting… {error}</p>}
      {room.phase === "lobby" && <RoomLobby room={room} lan={lan} busy={busy} message={message?.text ?? null} act={act} />}
      {(room.phase === "ready" || room.phase === "answer") && (
        <RoomPlay room={room} endsAt={endsAt} message={message} busy={busy} onAnswer={answer} onTurn={() => void act({ type: "turn" })} />
      )}
      {room.phase === "reveal" && <RoomReveal room={room} busy={busy} onNext={() => void act({ type: "next" })} />}
      {room.phase === "finished" && <RoomFinal room={room} busy={busy} onRematch={() => void act({ type: "rematch" })} onLeave={() => void act({ type: "leave" }).then(() => router.push("/party"))} />}
    </>
  );
}
