import { NextResponse, type NextRequest } from "next/server";
import { PLAYER_COOKIE } from "@/lib/cookie";

/** Give every visitor an anonymous id with their first page, before any API call can race to create one. */
export function proxy(request: NextRequest) {
  if (request.cookies.has(PLAYER_COOKIE)) return NextResponse.next();
  const id = crypto.randomUUID();
  request.cookies.set(PLAYER_COOKIE, id);
  const response = NextResponse.next({ request });
  response.cookies.set(PLAYER_COOKIE, id, {
    httpOnly: true,
    sameSite: "lax",
    secure: request.nextUrl.protocol === "https:",
    maxAge: 60 * 60 * 24 * 365,
    path: "/",
  });
  return response;
}

export const config = { matcher: ["/((?!_next|.*\\..*).*)"] };
