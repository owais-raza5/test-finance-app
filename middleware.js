// middleware.ts
import { authMiddleware } from "next-firebase-auth-edge/lib/next/middleware";
import { NextResponse } from "next/server";

import { authConfig } from "./config/server-config";

const PUBLIC_PATHS = [
  "/login",
  "/signup",
  "/forgot-password",
  "/reset-password",
];

function redirectToHome(request) {
  const url = request.nextUrl.clone();
  url.pathname = "/dashboard";
  url.search = "";
  return NextResponse.redirect(url);
}

function redirectToLogin(request) {
  if (PUBLIC_PATHS.includes(request.nextUrl.pathname)) {
    return NextResponse.next();
  }
  const url = request.nextUrl.clone();
  url.pathname = "/login";
  return NextResponse.redirect(url);
}

export async function middleware(request) {
  return authMiddleware(request, {
    loginPath: "/api/log-in",
    logoutPath: "/api/logout",
    apiKey: authConfig.apiKey,
    cookieName: authConfig.cookieName,
    cookieSerializeOptions: {
      path: "/",
      httpOnly: true,
      secure: true, // set to 'true' on https environments
      sameSite: "lax",
      maxAge: 12 * 60 * 60 * 24, // twelve days
    },
    cookieSignatureKeys: [
      process.env.COOKIE_SIGNATURE_KEY_1,
      process.env.COOKIE_SIGNATURE_KEY_2,
    ],
    serviceAccount: authConfig.serviceAccount,
    handleValidToken: async () => {
      if (PUBLIC_PATHS.includes(request.nextUrl.pathname)) {
        return redirectToHome(request);
      }
      return NextResponse.next();
    },
    handleInvalidToken: async () => {
      return redirectToLogin(request);
    },
    handleError: async () => {
      return redirectToLogin(request);
    },
  });
}

export const config = {
  matcher: [
    "/",
    "/((?!_next|favicon.ico|api|.*\\.).*)",
    "/api/log-in",
    "/api/logout",
  ],
};
