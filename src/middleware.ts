import { NextResponse } from "next/server";
import { NextRequest } from "next/server";

export function middleware(request: NextRequest, response: NextResponse) {
  const auth = request.cookies.get("auth");
  const pathname = request.nextUrl.pathname;
  if (!auth && pathname !== "/login") {
    return NextResponse.redirect(new URL("/login", request.url));
  }
  if (auth && pathname === "/login") {
    return NextResponse.redirect(new URL("/", request.url));
  }
  return NextResponse.next();
}

export const config = {
  matcher: [
    /*
     * Match all request paths except for the ones starting with:
     * - api (API routes)
     * - _next/static (static files)
     * - _next/image (image optimization files)
     * - favicon.ico (favicon file)
     */
    "/((?!api|_next/static|_next/image|favicon.ico|icon1.png).*)",
  ],
};
