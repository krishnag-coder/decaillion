import { handle } from "@/server/http";
import { currentPlayer } from "@/server/player";
import { finishSession } from "@/server/results";

export const POST = handle<{ params: Promise<{ id: string }> }>(async (_, { params }) =>
  finishSession(await currentPlayer(), (await params).id),
);
