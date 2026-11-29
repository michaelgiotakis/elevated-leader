import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

const DIAGNOSTIC_PATH = "/freedom-by-design";

/**
 * diagnostic.theelevatedleader.com.au serves the Freedom By Design Diagnostic.
 * Its paths map onto /freedom-by-design, so "/" on the subdomain is the landing page.
 * Locally, test with http://diagnostic.localhost:3000.
 */
export function proxy(request: NextRequest) {
  const host = request.headers.get("host") ?? "";
  if (!host.startsWith("diagnostic.")) return NextResponse.next();

  const { pathname } = request.nextUrl;
  if (pathname.startsWith(DIAGNOSTIC_PATH)) return NextResponse.next();

  const url = request.nextUrl.clone();
  url.pathname = DIAGNOSTIC_PATH + (pathname === "/" ? "" : pathname);
  return NextResponse.rewrite(url);
}

export const config = {
  // Skip Next.js internals, API routes and files with an extension (images, fonts, favicon).
  matcher: ["/((?!api|_next/static|_next/image|.*\\.[^/]+$).*)"],
};
