import { handle } from "@/server/http";
import { currentPlayer } from "@/server/player";
import { startRound } from "@/server/sessions";

export const POST = handle<{ params: Promise<{ id: string }> }>(async (_, { params }) =>
  startRound((await currentPlayer()).id, (await params).id),
);
