import { z } from "zod";
import { handle } from "@/server/http";
import { currentPlayer } from "@/server/player";
import { reviewRound } from "@/server/results";

export const GET = handle<{ params: Promise<{ id: string }> }>(async (request, { params }) => {
  const index = z.coerce.number().int().min(0).parse(new URL(request.url).searchParams.get("round"));
  return reviewRound((await currentPlayer()).id, (await params).id, index);
});
