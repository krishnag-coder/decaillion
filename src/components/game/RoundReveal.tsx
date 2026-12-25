"use client";

import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { useEffect, useRef } from "react";
import type { AnswerExample } from "@/lib/dto";
import { Button } from "../ui/Button";
import { Toggle } from "../ui/Choice";
import { StudyReview } from "./StudyReview";
import { formatShare, TierReveal } from "./TierReveal";
import type { ClosedRound } from "./useRoundGame";

interface RoundRevealProps {
  sessionId: string;
  result: ClosedRound;
  busy: boolean;
  onNext: () => void;
  /** Study mode only. */
  review?: { on: boolean; set: (on: boolean) => void } | undefined;
}

export function RoundReveal({ sessionId, result, busy, onNext, review }: RoundRevealProps) {
  const { round, examples } = result;
  const next = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    // The delay stops a held Enter key from skipping the reveal.
    const timer = setTimeout(() => next.current?.focus({ preventScroll: true }), 600);
    return () => clearTimeout(timer);
  }, []);

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} data-testid="reveal">
      <TierReveal tier={round.tier} points={round.points} bonus={round.bonus} />

      <div className="mt-7 max-w-prose text-lg" role="status">
        {round.answer ? (
          <>
            <p>
              <strong>{round.answer}</strong>
              {round.share !== null && <span className="text-mist">, given by an estimated {formatShare(round.share)} of players</span>}
            </p>
            {round.definition && <p className="mt-1 text-base text-mist">{round.definition}</p>}
          </>
        ) : (
          <p className="text-mist">{result.late ? "Time ran out." : "No valid answer this round."}</p>
        )}
      </div>

      {!review?.on && (examples.common || examples.rare) && (
        <dl className="mt-6 grid gap-4 border-t border-ice/10 pt-5 sm:grid-cols-2">
          {examples.common && <Example title="Most common" answer={examples.common} />}
          {examples.rare && <Example title="One you could have used" answer={examples.rare} />}
        </dl>
      )}

      {review && (
        <div className="mt-6 border-t border-ice/10 pt-4">
          <Toggle label="Study review" hint="Compare common and rare answers after each question" checked={review.on} onChange={review.set} />
          {review.on && <StudyReview sessionId={sessionId} round={round.index} />}
        </div>
      )}

      <Button ref={next} onClick={onNext} disabled={busy} className="mt-8">
        {result.isLast ? "See your scorecard" : "Next prompt"} <ArrowRight aria-hidden="true" className="size-5" />
      </Button>
    </motion.div>
  );
}

function Example({ title, answer }: { title: string; answer: AnswerExample }) {
  return (
    <div>
      <dt className="text-sm text-mist">{title} ({formatShare(answer.share)})</dt>
      <dd className="mt-1">
        <span className="font-semibold">{answer.text}</span>
        <span className="block text-sm text-mist">{answer.definition}</span>
      </dd>
    </div>
  );
}
