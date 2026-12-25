import { z } from "zod";
import { handle, readBody } from "@/server/http";
import { currentPlayer } from "@/server/player";
import { actOnRoom, viewRoom } from "@/server/rooms";

const schema = z.discriminatedUnion("type", [
  z.object({ type: z.enum(["start", "turn", "next", "rematch", "leave"]) }),
  z.object({ type: z.literal("answer"), text: z.string().max(200), giveUp: z.boolean().default(false) }),
]);

export const POST = handle<{ params: Promise<{ code: string }> }>(async (request, { params }) => {
  const action = await readBody(request, schema);
  const player = await currentPlayer();
  const { code } = await params;
  const { message } = await actOnRoom(player, code, action);
  return { message, room: await viewRoom(player, code) };
});
