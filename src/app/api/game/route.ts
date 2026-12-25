import { z } from "zod";
import { CLUSTER_IDS } from "@/lib/clusters";
import { MODES } from "@/lib/dto";
import { handle, readBody } from "@/server/http";
import { currentPlayer } from "@/server/player";
import { createSession, sessionView } from "@/server/sessions";

const schema = z.object({
  mode: z.enum(MODES),
  cluster: z.enum(CLUSTER_IDS).optional(),
  track: z.enum(["hs", "collegiate"]).optional(),
  timed: z.boolean().optional(),
  promptId: z.string().max(60).optional(),
});

export const POST = handle(async (request) => {
  const game = await readBody(request, schema);
  return sessionView(await createSession(await currentPlayer(), game));
});
