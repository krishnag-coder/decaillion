"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useCallback, useEffect, useRef, useState } from "react";
import { api, messageOf } from "@/lib/api";
import type { BlitzEntry, BlitzResult, RoundView, Scorecard, SessionView } from "@/lib/dto";
import { TIERS } from "@/lib/scoring";
import { sound } from "@/lib/sound";
import { useProfile } from "../Providers";
import { GameOver } from "../score/GameOver";
import { Button } from "../ui/Button";
import { ClusterTag } from "../ui/ClusterTag";
import { Gem } from "../ui/Gem";
import { ModeIntro } from "../ui/ModeIntro";
import { Notice } from "../ui/Notice";
import { DescentMeter } from "./DescentMeter";
import { Timer } from "./Timer";

type Live = { id: string; round: RoundView; endsAt: number };

export function BlitzGame() {
  const { refresh } = useProfile();
  const [live, setLive] = useState<Live | null>(null);
  const [card, setCard] = useState<Scorecard | null>(null);
  const [entries, setEntries] = useState<BlitzEntry[]>([]);
  const [score, setScore] = useState(0);
  const [text, setText] = useState("");
  const [note, setNote] = useState<{ id: number; text: string } | null>(null);
  const [over, setOver] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const input = useRef<HTMLInputElement>(null);
  /** Answers are sent one after another so diversity multipliers follow typing order. */
  const queue = useRef<Promise<void>>(Promise.resolve());

  async function start() {
    setBusy(true);
    setError(null);
    try {
      const session = await api<SessionView>("/api/game", { mode: "blitz" });
      const round = await api<RoundView>(`/api/game/${session.id}/round`, {});
      sound.start();
      setCard(null);
      setEntries([]);
      setScore(0);
      setText("");
      setNote(null);
      setOver(false);
      queue.current = Promise.resolve();
      setLive({ id: session.id, round, endsAt: Date.now() + (round.deadline ?? round.now) - round.now });
    } catch (caught) {
      setError(messageOf(caught));
    } finally {
      setBusy(false);
    }
  }

  const send = useCallback((id: string, answer: string) => {
    queue.current = queue.current.then(async () => {
      try {
        const result = await api<BlitzResult>(`/api/game/${id}/answer`, { blitz: true, text: answer });
        if (result.status === "over") return;
        if (result.status === "locked") {
          sound.lock(result.entry.tier);
          setEntries((all) => [result.entry, ...all]);
          setScore(result.score);
          setNote(null);
        } else {
          sound.reject();
          setNote({ id: Date.now(), text: `${answer}: ${result.message}` });
        }
      } catch (caught) {
        setNote({ id: Date.now(), text: messageOf(caught) });
      }
    });
  }, []);

  const finish = useCallback(async (id: string) => {
    setError(null);
    try {
      await queue.current;
      const result = await api<Scorecard>(`/api/game/${id}/finish`, {});
      sound.finish();
      setCard(result);
      void refresh();
    } catch (caught) {
      setError(messageOf(caught));
    }
  }, [refresh]);

  function expire() {
    if (!live) return;
    if (text.trim()) send(live.id, text.trim());
    setText("");
    setOver(true);
    void finish(live.id);
  }

  useEffect(() => {
    if (live) input.current?.focus();
  }, [live]);

  if (card) return <GameOver card={card} onAgain={() => { setCard(null); setLive(null); }} />;
  if (!live) {
    return (
      <>
        {error && <div className="mb-6"><Notice message={error} /></div>}
        <ModeIntro
          title="Boardroom Rapid-Fire" action="Deal me a prompt" busy={busy} onStart={start}
          lead="One broad prompt, 45 seconds. Type an answer, press Enter, and keep going."
          rules={[
            ["Spread out", "The first answer in each sub-category pays 1.5x."],
            ["Don't camp", "Repeats in the same sub-category pay 1x, then 0.75x, 0.5x and 0.25x."],
            ["Go rare", "Rarer answers are still worth up to 100 before the multiplier."],
          ]}
        />
      </>
    );
  }

  const families = new Set(entries.map((entry) => entry.family)).size;
  return (
    <div className="grid gap-8 lg:grid-cols-[13rem_1fr] lg:gap-14">
      <DescentMeter score={score} />
      <div className="min-w-0">
        <ClusterTag cluster={live.round.cluster} />
        <h1 className="display mt-3 mb-6 text-3xl sm:text-5xl" data-testid="prompt">{live.round.text}</h1>
        <Timer endsAt={live.endsAt} seconds={live.round.seconds} onExpire={expire} />
        <form
          className="mt-6" onSubmit={(event) => {
            event.preventDefault();
            if (over || !text.trim()) return;
            send(live.id, text.trim());
            setText("");
          }}
        >
          <label htmlFor="blitz" className="sr-only">Your answer</label>
          <div key={note?.id} className={`flex gap-3 ${note ? "animate-shake" : ""}`}>
            <input
              ref={input} id="blitz" value={text} onChange={(event) => setText(event.target.value)} autoFocus disabled={over}
              autoComplete="off" autoCapitalize="off" spellCheck={false} enterKeyHint="send" maxLength={80}
              placeholder="Type and press Enter" className="field text-lg"
            />
            <Button type="submit" disabled={over}>Stack</Button>
          </div>
          <p role="status" className="mt-3 min-h-6 text-sm text-mist">{over ? "Time! Adding up your board…" : note?.text}</p>
        </form>
        {error && <Notice message={error} onRetry={() => void finish(live.id)} />}

        <div className="mt-4 flex items-baseline gap-6 border-b border-ice/10 pb-3 text-sm text-mist">
          <span><span className="numeral text-xl text-ice">{entries.length}</span> locked</span>
          <span><span className="numeral text-xl text-ice">{families}</span> sub-categories</span>
          <span className="ml-auto lg:hidden"><span className="numeral text-xl text-ice">{score}</span> pts</span>
        </div>
        <ul className="h-80 overflow-hidden mask-b-from-70%" aria-label="Locked answers, newest first" data-testid="ticker">
          <AnimatePresence initial={false}>
            {entries.map((entry) => (
              <motion.li
                key={entry.text} layout initial={{ opacity: 0, x: -30 }} animate={{ opacity: 1, x: 0 }}
                transition={{ type: "spring", stiffness: 420, damping: 32 }}
                className="grid grid-cols-[auto_1fr_auto] items-center gap-3 border-b border-ice/7 py-2.5"
              >
                <Gem className="h-4 w-4.5" color={TIERS[entry.tier].color} />
                <span className="min-w-0">
                  <span className="font-semibold">{entry.text}</span>
                  <span className="block truncate text-sm text-mist">{entry.family}, {TIERS[entry.tier].label}</span>
                </span>
                <span className="text-right">
                  <span className="numeral">+{entry.points}</span>
                  <span className={`block text-xs ${entry.multiplier > 1 ? "font-bold text-gold" : "text-mist"}`}>{entry.multiplier}x</span>
                </span>
              </motion.li>
            ))}
          </AnimatePresence>
        </ul>
      </div>
    </div>
  );
}
