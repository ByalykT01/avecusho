import NextAuth from "next-auth";
import type { NextFetchEvent, NextRequest } from "next/server";
import {
  DEFAULT_LOGIN_REDIRECT,
  apiAuthPrefix,
  authRoutes,
  publicRoutePrefixes,
  publicRoutes,
} from "../routes";

const publicRoutesSet = new Set(publicRoutes);
const authRoutesSet = new Set(authRoutes);

// The proxy only needs the JWT to decide whether to redirect.
const { auth } = NextAuth({ providers: [] });

const requireSession = auth((req, _event: NextFetchEvent) => {
  const { nextUrl } = req;
  const { pathname } = nextUrl;

  if (authRoutesSet.has(pathname)) {
    if (req.auth) {
      return Response.redirect(new URL(DEFAULT_LOGIN_REDIRECT, nextUrl));
    }
    return;
  }

  if (req.auth) {
    return;
  }

  if (pathname.startsWith("/api/")) {
    return Response.json({ error: "Unauthorized" }, { status: 401 });
  }

  return Response.redirect(new URL("/auth/login", nextUrl));
});

export default function proxy(req: NextRequest, event: NextFetchEvent) {
  const { pathname } = req.nextUrl;
  const isCheckoutStatus =
    pathname === "/api/checkout_sessions" && req.method === "GET";

  // Auth endpoints issue their own cookies, so let them handle the request directly.
  if (
    pathname === apiAuthPrefix ||
    pathname.startsWith(`${apiAuthPrefix}/`) ||
    isCheckoutStatus ||
    publicRoutesSet.has(pathname) ||
    publicRoutePrefixes.some((prefix) => pathname.startsWith(prefix))
  ) {
    return;
  }

  return requireSession(req, event);
}

export const config = {
  matcher: [
    "/((?!_next|[^?]*\\.(?:html?|css|js(?!on)|jpe?g|webp|png|gif|svg|ttf|woff2?|ico|csv|docx?|xlsx?|zip|webmanifest)).*)",
    "/(api|trpc)(.*)",
  ],
};
