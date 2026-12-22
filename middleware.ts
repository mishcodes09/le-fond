import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { CURRENCY_COOKIE, CURRENCY_MAX_AGE, currencyForCountry } from "./lib/currency";

export function middleware(request: NextRequest) {
  const response = NextResponse.next();
  if (request.cookies.has(CURRENCY_COOKIE)) return response;
  // Local testing: clear lf_currency, then visit /contact?country=GB.
  // Production and preview builds always ignore the query override.
  const override = process.env.NODE_ENV === "development" ? request.nextUrl.searchParams.get("country") : null;
  const country = override || request.headers.get("x-vercel-ip-country");
  response.cookies.set(CURRENCY_COOKIE, currencyForCountry(country), {
    path: "/", maxAge: CURRENCY_MAX_AGE, sameSite: "lax", secure: request.nextUrl.protocol === "https:",
  });
  return response;
}

export const config = {
  matcher: ["/((?!api(?:/|$)|_next(?:/|$)|static(?:/|$)|images(?:/|$)|.*\\.).*)"],
};
