"use client";

import { useEffect, useRef, useState } from "react";
import { MAX_ATTEMPTS } from "@/lib/scoring";
import { Button } from "../ui/Button";
import { Timer } from "./Timer";

interface AnswerPanelProps {
  /** Local epoch ms, or null for untimed play. */
  endsAt: number | null;
  seconds: number;
  label: string;
  placeholder: string;
  maxLength?: number;
  /** `id` changes with each rejection so the same text shakes again. */
  message: { id: number; text: string } | null;
  attemptsLeft: number;
  busy: boolean;
  onSubmit: (text: string, giveUp: boolean) => void;
}

/** Timer plus one text field. Whatever is typed when time runs out is submitted. */
export function AnswerPanel({ endsAt, seconds, label, placeholder, maxLength = 80, message, attemptsLeft, busy, onSubmit }: AnswerPanelProps) {
  const [text, setText] = useState("");
  const [expired, setExpired] = useState(false);
  const sentFinal = useRef(false);
  const input = useRef<HTMLInputElement>(null);

  useEffect(() => {
    // Wait for an answer already in flight, then send the last word once.
    if (!expired || busy || sentFinal.current) return;
    sentFinal.current = true;
    onSubmit(text, true);
  }, [expired, busy, text, onSubmit]);

  useEffect(() => {
    if (message) input.current?.select();
  }, [message]);

  return (
    <div>
      {endsAt !== null && <Timer endsAt={endsAt} seconds={seconds} onExpire={() => setExpired(true)} />}
      <form
        className="mt-6"
        onSubmit={(event) => {
          event.preventDefault();
          if (!busy && !expired) onSubmit(text, false);
        }}
      >
        <label htmlFor="answer" className="sr-only">{label}</label>
        <div key={message?.id} className={`flex flex-col gap-3 sm:flex-row ${message ? "animate-shake" : ""}`}>
          <input
            ref={input} id="answer" value={text} onChange={(event) => setText(event.target.value)} autoFocus autoComplete="off"
            autoCapitalize="off" spellCheck={false} enterKeyHint="go" maxLength={maxLength} placeholder={placeholder}
            disabled={expired} aria-describedby="answer-note" className="field text-lg"
          />
          <Button type="submit" disabled={busy || expired} className="sm:w-40">Lock it in</Button>
        </div>
        <div className="mt-3 flex min-h-11 items-center justify-between gap-4 text-sm">
          <p id="answer-note" role="status" className={message ? "text-ice" : "text-mist"}>
            {message?.text ?? `${attemptsLeft} of ${MAX_ATTEMPTS} tries left`}
          </p>
          <button type="button" disabled={busy || expired} onClick={() => onSubmit("", true)} className="min-h-11 px-2 text-mist underline-offset-4 hover:text-ice hover:underline">
            Skip
          </button>
        </div>
      </form>
    </div>
  );
}
