"use client";

import { useEffect, useState } from "react";
import { api, messageOf } from "@/lib/api";
import type { AnswerExample, Review } from "@/lib/dto";
import { Notice } from "../ui/Notice";
import { formatShare } from "./TierReveal";

export function StudyReview({ sessionId, round }: { sessionId: string; round: number }) {
  const [review, setReview] = useState<Review | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let current = true;
    api<Review>(`/api/game/${sessionId}/review?round=${round}`)
      .then((data) => current && setReview(data))
      .catch((caught: unknown) => current && setError(messageOf(caught)));
    return () => void (current = false);
  }, [sessionId, round]);

  if (error) return <Notice message={error} />;
  if (!review) return <p className="min-h-80 py-6 text-mist">Loading the review…</p>;
  return (
    <div className="mt-3 grid gap-x-8 gap-y-6 md:grid-cols-2" data-testid="study-review">
      <AnswerList title="Five most common" note="Safe on an exam. Low points here." answers={review.common} yours={review.yourAnswer} />
      <AnswerList title="Five in a DECAillion" note="Learn these for ICDC depth." answers={review.rare} yours={review.yourAnswer} />
      <p className="text-sm text-mist md:col-span-2">Percentages are estimated shares of players, updated as people answer.</p>
    </div>
  );
}

function AnswerList({ title, note, answers, yours }: { title: string; note: string; answers: AnswerExample[]; yours: string | null }) {
  return (
    <section>
      <h2 className="text-lg font-bold">{title}</h2>
      <p className="text-sm text-mist">{note}</p>
      <ul className="mt-3 divide-y divide-ice/10 border-y border-ice/10">
        {answers.map((answer) => (
          <li key={answer.text} className="py-2.5">
            <div className="flex items-baseline justify-between gap-3">
              <span className="font-semibold">{answer.text}{answer.text === yours && " (yours)"}</span>
              <span className="numeral text-sm text-mist">{formatShare(answer.share)}</span>
            </div>
            <p className="text-sm text-mist">{answer.definition}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
