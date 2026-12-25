import { z } from "zod";
import { handle, readBody } from "@/server/http";
import { submitAnswer, submitBlitz } from "@/server/play";
import { currentPlayer } from "@/server/player";

const schema = z.union([
  z.object({ blitz: z.literal(true), text: z.string().max(200) }),
  z.object({
    index: z.number().int().min(0).max(10_000),
    text: z.string().max(200),
    giveUp: z.boolean().default(false),
  }),
]);

export const POST = handle<{ params: Promise<{ id: string }> }>(async (request, { params }) => {
  const body = await readBody(request, schema);
  const player = await currentPlayer();
  const { id } = await params;
  return "blitz" in body ? submitBlitz(player.id, id, body.text) : submitAnswer(player.id, id, body);
});
