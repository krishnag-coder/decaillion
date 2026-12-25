"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { api, messageOf } from "@/lib/api";
import type { RoomView } from "@/lib/dto";

export type RoomCommand = { type: "start" | "turn" | "next" | "rematch" | "leave" } | { type: "answer"; text: string; giveUp: boolean };

const POLL_MS = 1000;

export function useRoom(code: string) {
  const [room, setRoom] = useState<RoomView | null>(null);
  const [endsAt, setEndsAt] = useState<number | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [message, setMessage] = useState<{ id: number; text: string } | null>(null);
  const [busy, setBusy] = useState(false);
  /** Ignore replies that started before the newest one applied. */
  const issued = useRef(0);
  const applied = useRef(0);
  const serverEnd = useRef<number | null>(null);

  const apply = useCallback((ticket: number, view: RoomView) => {
    if (ticket < applied.current) return;
    applied.current = ticket;
    if (view.endsAt !== serverEnd.current) {
      serverEnd.current = view.endsAt;
      setEndsAt(view.endsAt === null ? null : Date.now() + view.endsAt - view.now);
      setMessage(null);
    }
    setRoom(view);
    setError(null);
  }, []);

  useEffect(() => {
    let stopped = false;
    let timer: ReturnType<typeof setTimeout>;
    async function poll() {
      const ticket = ++issued.current;
      try {
        const view = await api<RoomView>(`/api/rooms/${code}`);
        if (!stopped) apply(ticket, view);
      } catch (caught) {
        if (!stopped) setError(messageOf(caught));
      }
      if (!stopped) timer = setTimeout(poll, POLL_MS);
    }
    void poll();
    return () => {
      stopped = true;
      clearTimeout(timer);
    };
  }, [code, apply]);

  const act = useCallback(async (command: RoomCommand) => {
    const ticket = ++issued.current;
    setBusy(true);
    try {
      const reply = await api<{ message: string | null; room: RoomView }>(`/api/rooms/${code}/action`, command);
      apply(ticket, reply.room);
      if (reply.message) setMessage({ id: Date.now(), text: reply.message });
    } catch (caught) {
      setMessage({ id: Date.now(), text: messageOf(caught) });
    } finally {
      setBusy(false);
    }
  }, [code, apply]);

  const join = useCallback(async (name: string) => {
    const ticket = ++issued.current;
    apply(ticket, await api<RoomView>(`/api/rooms/${code}/join`, { name }));
  }, [code, apply]);

  return { room, endsAt, error, message, busy, act, join };
}
