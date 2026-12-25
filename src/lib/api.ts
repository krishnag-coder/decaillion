/** JSON fetch for client components. Throws an Error with a message safe to show. */
export async function api<T>(path: string, body?: unknown, method = body === undefined ? "GET" : "POST"): Promise<T> {
  let response: Response;
  try {
    response = await fetch(path, {
      method,
      ...(body === undefined ? {} : { headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) }),
    });
  } catch {
    throw new Error("Can't reach the game server. Check your connection and try again.");
  }
  const data = (await response.json().catch(() => null)) as (T & { error?: string }) | null;
  if (!response.ok || data === null) throw new Error(data?.error ?? "The server sent an unexpected reply. Try again.");
  return data;
}

export const messageOf = (error: unknown): string => (error instanceof Error ? error.message : "Something went wrong.");
