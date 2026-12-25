import { z } from "zod";
import { handle, playerName, readBody } from "@/server/http";
import { currentPlayer } from "@/server/player";
import { joinRoom, viewRoom } from "@/server/rooms";

export const POST = handle<{ params: Promise<{ code: string }> }>(async (request, { params }) => {
  const { name } = await readBody(request, z.object({ name: playerName }));
  const player = await currentPlayer();
  const { code } = await params;
  await joinRoom(player, code, name);
  return viewRoom(player, code);
});
