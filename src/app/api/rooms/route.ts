import { z } from "zod";
import { CLUSTER_IDS } from "@/lib/clusters";
import { handle, playerName, readBody } from "@/server/http";
import { currentPlayer, displayName } from "@/server/player";
import { createRoom } from "@/server/rooms";

const schema = z.object({
  kind: z.enum(["online", "projector", "pass"]),
  hostName: playerName.optional(),
  cluster: z.enum(CLUSTER_IDS).optional(),
  rounds: z.number().int().min(3).max(10).default(5),
  seconds: z.number().int().min(15).max(60).default(20),
  names: z.array(playerName).max(10, "Pass & Play supports up to 10 players.").default([]),
});

export const POST = handle(async (request) => {
  const input = await readBody(request, schema);
  const player = await currentPlayer();
  return createRoom(player, { ...input, hostName: input.hostName ?? displayName(player) });
});
