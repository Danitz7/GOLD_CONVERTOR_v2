import { NextRequest } from "next/server.js";
import { NextResponse } from "next/server";
import { auth, getsession } from "./lib/auth";
import { headers } from "next/headers";

export async function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;

  const session = await auth.api.getSession({
    headers: request.headers,
  });
  if (pathname === "/" && !session) {
    // ۵. در Next.js ریدایرکت باید با new URL همراه با آدرس پایه (request.url) باشد

    return NextResponse.redirect(new URL("/signup", request.url));
  }
  return NextResponse.next();
}
