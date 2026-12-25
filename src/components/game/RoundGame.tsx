"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Flame } from "lucide-react";
import { useState, type ReactNode } from "react";
import type { Mode } from "@/lib/dto";
import { GameOver } from "../score/GameOver";
import { Button } from "../ui/Button";
import { ClusterTag } from "../ui/ClusterTag";
import { Notice } from "../ui/Notice";
import { AnswerPanel } from "./AnswerPanel";
import { DescentMeter } from "./DescentMeter";
import { RoundReveal } from "./RoundReveal";
import { useRoundGame, type GameRequest } from "./useRoundGame";

interface RoundGameProps {
  mode: Exclude<Mode, "blitz">;
  /** Setup screen. Call `start` from a click so audio is allowed. */
  setup: (start: (request: GameRequest) => void, busy: boolean) => ReactNode;
}

export function RoundGame({ mode, setup }: RoundGameProps) {
  const game = useRoundGame();
  const [review, setReview] = useState(true);
  const { stage, session, error } = game;

  if (stage.name === "setup") {
    return (
      <>
        {error && <div className="mb-6"><Notice message={error.text} onRetry={error.retry} /></div>}
        {setup(game.start, game.busy)}
      </>
    );
  }
  if (stage.name === "done") return <GameOver card={stage.card} onAgain={mode === "daily" ? undefined : game.reset} />;

  const { round } = stage;
  const isReverse = mode === "reverse";
  return (
    <div className="grid gap-8 lg:grid-cols-[13rem_1fr] lg:gap-14">
      <DescentMeter score={game.score} />
      <div className="min-w-0">
        <div className="mb-6 flex flex-wrap items-center justify-between gap-x-6 gap-y-2 text-sm">
          <span className="font-semibold">
            Round {round.index + 1}{session?.totalRounds ? ` of ${session.totalRounds}` : ""}
          </span>
          <ClusterTag cluster={round.cluster} />
          <span className="flex items-center gap-4">
            {game.combo > 1 && (
              <span className="flex items-center gap-1.5 font-semibold text-gold">
                <Flame aria-hidden="true" className="size-4" />{game.combo} in a row
              </span>
            )}
            <span className="numeral text-xl lg:hidden">{game.score}</span>
            {mode === "study" && (
              <button type="button" disabled={game.busy} onClick={game.finish} className="min-h-11 text-mist underline-offset-4 hover:text-ice hover:underline">
                End session
              </button>
            )}
          </span>
        </div>

        <AnimatePresence mode="wait" initial={false}>
          <motion.section
            key={round.index} initial={{ opacity: 0, y: 28 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -28 }}
            transition={{ duration: 0.22 }} aria-live="polite"
          >
            {isReverse && <p className="mb-2 text-mist">Write a prompt where this would be a rare answer:</p>}
            <h1 className="display text-3xl sm:text-5xl" data-testid="prompt">{round.text}</h1>
            {isReverse && <p className="mt-3 max-w-prose text-mist">{round.definition}</p>}
          </motion.section>
        </AnimatePresence>

        <div className="mt-8">
          {error && <div className="mb-6"><Notice message={error.text} onRetry={error.retry} /></div>}
          {stage.name === "playing" ? (
            <AnswerPanel
              key={round.index} endsAt={round.endsAt} seconds={round.seconds} label={isReverse ? "Your prompt" : "Your answer"}
              placeholder={isReverse ? "e.g. types of pricing strategies" : "Type any valid answer"} maxLength={isReverse ? 120 : 80}
              message={game.message} attemptsLeft={round.attemptsLeft} busy={game.busy} onSubmit={game.submit}
            />
          ) : (
            <RoundReveal
              key={`reveal-${round.index}`} sessionId={session!.id} result={stage.result} busy={game.busy} onNext={game.next}
              review={mode === "study" ? { on: review, set: setReview } : undefined}
            />
          )}
        </div>
      </div>
    </div>
  );
}
