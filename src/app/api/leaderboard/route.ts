import { utcDate } from "@/lib/daily";
import { handle } from "@/server/http";
import { currentPlayer } from "@/server/player";
import { leaderboard } from "@/server/results";

export const GET = handle(async () => leaderboard((await currentPlayer()).id, utcDate()));
