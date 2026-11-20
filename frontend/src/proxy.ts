import { NextResponse, type NextRequest } from "next/server";
import { isShowcaseMode } from "./lib/siteMode";
import { showcasePathAllowed } from "./lib/showcaseAccess";

export function proxy(request: NextRequest) {
  if (!isShowcaseMode()) return NextResponse.next();
  const allowed = showcasePathAllowed(request.nextUrl.pathname);
  if (!allowed || !["GET", "HEAD"].includes(request.method)) {
    return new NextResponse("Not found", { status: 404, headers: {
      "Cache-Control": "private, no-store", "X-Robots-Tag": "noindex, nofollow",
      "Content-Type": "text/plain; charset=utf-8",
    } });
  }
  return NextResponse.next();
}
