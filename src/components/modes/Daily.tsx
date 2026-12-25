"use client";

import { RoundGame } from "../game/RoundGame";
import { useProfile } from "../Providers";
import { ModeIntro } from "../ui/ModeIntro";

export function Daily() {
  const { profile } = useProfile();
  const status = profile?.daily.status;
  return (
    <RoundGame
      mode="daily"
      setup={(start, busy) => (
        <ModeIntro
          title="Daily Diamond Dive" busy={busy} onStart={() => start({ mode: "daily" })}
          lead="Seven prompts, one from each cluster, the same for everyone until midnight UTC. One attempt per day."
          action={status === "complete" ? "See today's scorecard" : status === "active" ? "Resume the dive" : "Start the dive"}
          rules={[
            ["20 seconds each", "The clock runs on the server, so a refresh won't stop it."],
            ["First valid answer locks", "You get three tries to land one. Small typos are forgiven."],
            ["Build a run", "Back-to-back answers at Regional Finalist or better earn 10 to 25 bonus points."],
            ["700 wins the glass", "Every point takes you deeper."],
          ]}
        />
      )}
    />
  );
}
