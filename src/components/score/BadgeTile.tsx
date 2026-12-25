import {
  Compass, Crown, Flame, Gem, Handshake, Layers, Medal, Repeat, Shield, Shuffle, Star, Target, Trophy, Zap, type LucideIcon,
} from "lucide-react";
import type { Badge } from "@/lib/badges";

const ICONS: Record<Badge["icon"], LucideIcon> = {
  Compass, Crown, Flame, Gem, Handshake, Layers, Medal, Repeat, Shield, Shuffle, Star, Target, Trophy, Zap,
};

export function BadgeTile({ badge, unlocked }: { badge: Badge; unlocked: boolean }) {
  const Icon = ICONS[badge.icon];
  return (
    <li className="flex items-center gap-3.5">
      <span className={`cut grid size-12 shrink-0 place-items-center ${unlocked ? "bg-gold text-abyss" : "bg-ridge/70 text-mist"}`}>
        <Icon aria-hidden="true" className="size-6" />
      </span>
      <span>
        <span className={`font-semibold ${unlocked ? "" : "text-mist"}`}>{badge.name}</span>
        <span className="block text-sm text-mist">{badge.how}{unlocked ? "" : " (locked)"}</span>
      </span>
    </li>
  );
}
