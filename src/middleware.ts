import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { jwtVerify } from "jose";

const JWT_SECRET_VAL = process.env.JWT_SECRET || "yuktilabs-dev-only-secret-do-not-use-in-prod";
const JWT_SECRET = new TextEncoder().encode(JWT_SECRET_VAL);
const SESSION_COOKIE_NAME = "yuktilabs_session";

export async function middleware(request: NextRequest) {
  const token = request.cookies.get(SESSION_COOKIE_NAME)?.value;
  const { pathname } = request.nextUrl;

  // Let public routing pass directly
  if (
    pathname === "/" ||
    pathname.startsWith("/verify") ||
    pathname.startsWith("/certificate") ||
    pathname.startsWith("/api/auth") ||
    pathname.startsWith("/only-logo.png") ||
    pathname.startsWith("/full-logo.png")
  ) {
    return NextResponse.next();
  }

  let user = null;
  if (token) {
    try {
      const { payload } = await jwtVerify(token, JWT_SECRET);
      user = payload as { userId: string; email: string; role: string };
    } catch (e) {
      // Invalid token
    }
  }

  // Redirect unauthenticated requests to login
  if (!user) {
    if (
      pathname.startsWith("/dashboard") ||
      pathname.startsWith("/assessment") ||
      pathname.startsWith("/admin")
    ) {
      const loginUrl = new URL("/login", request.url);
      return NextResponse.redirect(loginUrl);
    }
  } else {
    // Redirect authenticated users away from auth pages
    if (
      pathname === "/login" ||
      pathname === "/register" ||
      pathname === "/forgot-password" ||
      pathname === "/reset-password"
    ) {
      const dashboardUrl = new URL("/dashboard", request.url);
      return NextResponse.redirect(dashboardUrl);
    }

    // Protect admin route
    if (pathname.startsWith("/admin") && user.role !== "admin") {
      const dashboardUrl = new URL("/dashboard", request.url);
      return NextResponse.redirect(dashboardUrl);
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    "/((?!_next/static|_next/image|favicon.ico|sitemap.xml|robots.txt).*)",
  ],
};
