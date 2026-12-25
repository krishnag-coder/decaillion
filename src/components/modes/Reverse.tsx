"use client";

import { RoundGame } from "../game/RoundGame";
import { ModeIntro } from "../ui/ModeIntro";

export function Reverse() {
  return (
    <RoundGame
      mode="reverse"
      setup={(start, busy) => (
        <ModeIntro
          title="Un-DECAillion" busy={busy} onStart={() => start({ mode: "reverse" })} action="Start five rounds"
          lead="The roleplay, reversed. We hand you an answer. Write a prompt it correctly fits, but that few people would answer with it."
          rules={[
            ["Example", "For “Loss leader pricing”, “pricing strategies” is common. “Ways supermarkets attract shoppers” is rare."],
            ["Name a category", "Say what kind of thing it is, in 14 words or fewer."],
            ["Don't leak", "Using words from the answer is rejected."],
            ["45 seconds, three tries", "The judge reads for known categories, so plain wording works best."],
          ]}
        />
      )}
    />
  );
}
