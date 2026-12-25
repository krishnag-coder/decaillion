import { handle } from "@/server/http";
import { currentPlayer } from "@/server/player";
import { viewRoom } from "@/server/rooms";

export const GET = handle<{ params: Promise<{ code: string }> }>(async (_, { params }) =>
  viewRoom(await currentPlayer(), (await params).code),
);
