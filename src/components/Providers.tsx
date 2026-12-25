"use client";

import { MotionConfig } from "framer-motion";
import { createContext, use, useCallback, useEffect, useMemo, useState, type ReactNode } from "react";
import { api, messageOf } from "@/lib/api";
import type { Profile } from "@/lib/dto";

interface ProfileState {
  profile: Profile | null;
  error: string | null;
  refresh: () => Promise<void>;
  setProfile: (profile: Profile) => void;
}

const ProfileContext = createContext<ProfileState | null>(null);

export function useProfile(): ProfileState {
  const value = use(ProfileContext);
  if (!value) throw new Error("useProfile needs Providers");
  return value;
}

export function Providers({ children }: { children: ReactNode }) {
  const [profile, setProfile] = useState<Profile | null>(null);
  const [error, setError] = useState<string | null>(null);
  const refresh = useCallback(async () => {
    try {
      setProfile(await api<Profile>("/api/me"));
      setError(null);
    } catch (caught) {
      setError(messageOf(caught));
    }
  }, []);
  useEffect(() => void refresh(), [refresh]);
  const value = useMemo(() => ({ profile, error, refresh, setProfile }), [profile, error, refresh]);

  return (
    <MotionConfig reducedMotion="user">
      <ProfileContext value={value}>{children}</ProfileContext>
    </MotionConfig>
  );
}
