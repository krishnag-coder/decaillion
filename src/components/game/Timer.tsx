"use client";

import { useEffect, useRef, useState } from "react";
import { sound } from "@/lib/sound";

interface TimerProps {
  /** Local epoch ms. */
  endsAt: number;
  seconds: number;
  onExpire?: () => void;
  large?: boolean;
}

/** Display only: the server holds the real deadline. */
export function Timer({ endsAt, seconds, onExpire, large }: TimerProps) {
  const [left, setLeft] = useState(() => Math.max(0, endsAt - Date.now()));
  const expire = useRef(onExpire);
  useEffect(() => void (expire.current = onExpire));

  useEffect(() => {
    let lastSecond = Math.ceil((endsAt - Date.now()) / 1000);
    const timer = setInterval(() => {
      const remaining = Math.max(0, endsAt - Date.now());
      setLeft(remaining);
      const second = Math.ceil(remaining / 1000);
      if (second !== lastSecond && second > 0 && second <= 10) sound.tick(second <= 5);
      lastSecond = second;
      if (remaining === 0) {
        clearInterval(timer);
        expire.current?.();
      }
    }, 100);
    return () => clearInterval(timer);
  }, [endsAt]);

  const second = Math.ceil(left / 1000);
  const color = second <= 5 ? "var(--color-coral)" : second <= 10 ? "var(--color-gold)" : "var(--color-cyan)";
  return (
    <div className="flex items-center gap-4" role="timer" aria-label={`${second} seconds left`}>
      <span className={`numeral text-right ${large ? "w-24 text-7xl" : "w-12 text-4xl"}`} style={{ color }}>{second}</span>
      <span className="h-1.5 flex-1 overflow-hidden rounded-full bg-ridge">
        <span
          className="block h-full origin-left rounded-full transition-transform duration-100 ease-linear"
          style={{ background: color, transform: `scaleX(${Math.min(1, left / (seconds * 1000))})` }}
        />
      </span>
    </div>
  );
}
