"use client";

import { useState } from "react";
import type { Scorecard as Card } from "@/lib/dto";
import { GLASS_SCORE, stageFor } from "@/lib/scoring";
import { DescentMeter } from "../game/DescentMeter";
import { Button, ButtonLink } from "../ui/Button";
import { Scorecard } from "./Scorecard";

export function GameOver({ card, onAgain }: { card: Card; onAgain?: (() => void) | undefined }) {
  const [open, setOpen] = useState(true);
  return (
    <div className="grid gap-8 lg:grid-cols-[13rem_1fr] lg:gap-14">
      <DescentMeter score={card.score} />
      <div className="lg:pt-10">
        <h1 className="display text-4xl sm:text-6xl">
          {card.score >= GLASS_SCORE ? "You brought home the glass." : `You reached ${stageFor(card.score).label}.`}
        </h1>
        <p className="mt-4 text-lg text-mist">
          {card.mode === "daily" ? "A new set of seven prompts opens at midnight UTC." : `${card.score} points this run.`}
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Button onClick={() => setOpen(true)}>Open scorecard</Button>
          {onAgain && <Button look="royal" onClick={onAgain}>Play again</Button>}
          <ButtonLink href="/" look="quiet">All modes</ButtonLink>
        </div>
      </div>
      <Scorecard card={card} open={open} onClose={() => setOpen(false)} />
    </div>
  );
}
