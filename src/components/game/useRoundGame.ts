"use client";

import { useCallback, useRef, useState } from "react";
import { api, messageOf } from "@/lib/api";
import type { Cluster } from "@/lib/clusters";
import type { AnswerResult, Mode, RoundView, Scorecard, SessionView, Track } from "@/lib/dto";
import { sound } from "@/lib/sound";
import { useProfile } from "../Providers";

export interface GameRequest {
  mode: Mode;
  cluster?: Cluster;
  track?: Track;
  timed?: boolean;
}

export type OpenRound = RoundView & { endsAt: number | null };
export type ClosedRound = Extract<AnswerResult, { status: "closed" }>;

type Stage =
  | { name: "setup" }
  | { name: "playing"; round: OpenRound }
  | { name: "revealed"; round: OpenRound; result: ClosedRound }
  | { name: "done"; card: Scorecard };

/** Client side of a round-based game. The server decides everything; this keeps the screen in step. */
export function useRoundGame() {
  const { refresh } = useProfile();
  const [stage, setStage] = useState<Stage>({ name: "setup" });
  const [session, setSession] = useState<SessionView | null>(null);
  const [score, setScore] = useState(0);
  const [combo, setCombo] = useState(0);
  const [message, setMessage] = useState<{ id: number; text: string } | null>(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<{ text: string; retry: () => void } | null>(null);
  const inFlight = useRef(false);

  /** One request at a time; a failure keeps the action so it can be retried. */
  const run = useCallback((action: () => Promise<void>) => {
    if (inFlight.current) return;
    inFlight.current = true;
    setBusy(true);
    setError(null);
    action()
      .catch((caught: unknown) => setError({ text: messageOf(caught), retry: () => run(action) }))
      .finally(() => {
        inFlight.current = false;
        setBusy(false);
      });
  }, []);

  const openRound = useCallback(async (id: string) => {
    const round = await api<RoundView>(`/api/game/${id}/round`, {});
    setMessage(null);
    setStage({ name: "playing", round: { ...round, endsAt: round.deadline === null ? null : Date.now() + round.deadline - round.now } });
  }, []);

  const finishGame = useCallback(async (id: string) => {
    const card = await api<Scorecard>(`/api/game/${id}/finish`, {});
    setScore(card.score);
    setStage({ name: "done", card });
    sound.finish();
    void refresh();
  }, [refresh]);

  const start = useCallback((request: GameRequest) => run(async () => {
    const created = await api<SessionView>("/api/game", request);
    setSession(created);
    setScore(created.score);
    setCombo(created.combo);
    if (created.status === "complete" || (created.totalRounds !== null && created.roundIndex >= created.totalRounds)) {
      await finishGame(created.id);
    } else {
      sound.start();
      await openRound(created.id);
    }
  }), [run, openRound, finishGame]);

  const submit = useCallback((text: string, giveUp: boolean) => {
    if (!session || stage.name !== "playing") return;
    const { round } = stage;
    run(async () => {
      const result = await api<AnswerResult>(`/api/game/${session.id}/answer`, { index: round.index, text, giveUp });
      if (result.status === "retry") {
        sound.reject();
        setMessage({ id: Date.now(), text: result.message });
        setStage({ name: "playing", round: { ...round, attemptsLeft: result.attemptsLeft } });
        return;
      }
      sound.reveal(result.round.tier);
      if (result.round.bonus > 0) sound.combo(result.combo);
      setScore(result.score);
      setCombo(result.combo);
      setStage({ name: "revealed", round, result });
    });
  }, [run, session, stage]);

  const next = useCallback(() => {
    if (!session || stage.name !== "revealed") return;
    const { isLast } = stage.result;
    run(() => (isLast ? finishGame(session.id) : openRound(session.id)));
  }, [run, session, stage, openRound, finishGame]);

  const finish = useCallback(() => {
    if (session) run(() => finishGame(session.id));
  }, [run, session, finishGame]);

  const reset = useCallback(() => {
    setStage({ name: "setup" });
    setSession(null);
    setScore(0);
    setCombo(0);
    setError(null);
  }, []);

  return { stage, session, score, combo, message, busy, error, start, submit, next, finish, reset };
}
