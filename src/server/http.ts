import { z } from "zod";

/** An expected failure with a message that is safe to show the player. */
export class GameError extends Error {
  constructor(
    readonly status: number,
    message: string,
  ) {
    super(message);
  }
}

type Handler<C> = (request: Request, context: C) => Promise<unknown>;

/** Wrap a route: JSON out, GameError and zod errors mapped to 4xx, anything else logged as 500. */
export function handle<C>(fn: Handler<C>) {
  return async (request: Request, context: C): Promise<Response> => {
    try {
      return Response.json(await fn(request, context), { headers: { "Cache-Control": "no-store" } });
    } catch (error) {
      if (error instanceof GameError) return Response.json({ error: error.message }, { status: error.status });
      if (error instanceof z.ZodError) {
        return Response.json({ error: error.issues[0]?.message ?? "Invalid request" }, { status: 400 });
      }
      console.error(error);
      return Response.json({ error: "Something went wrong on the server. Try again." }, { status: 500 });
    }
  };
}

export async function readBody<T extends z.ZodType>(request: Request, schema: T): Promise<z.infer<T>> {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    throw new GameError(400, "Expected a JSON body.");
  }
  return schema.parse(body);
}

export const playerName = z
  .string()
  .transform((name) => name.replace(/[\u0000-\u001f\u007f<>]/g, "").replace(/\s+/g, " ").trim())
  .pipe(z.string().min(1, "Enter a name.").max(20, "Names can be up to 20 characters."));
