import { z } from "zod";
import { db } from "@/server/db";
import { handle, playerName, readBody } from "@/server/http";
import { currentPlayer, profileOf } from "@/server/player";

export const GET = handle(async () => profileOf(await currentPlayer()));

export const PATCH = handle(async (request) => {
  const { name } = await readBody(request, z.object({ name: playerName }));
  const player = await currentPlayer();
  return profileOf(await db.player.update({ where: { id: player.id }, data: { name } }));
});
