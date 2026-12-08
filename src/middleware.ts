import { NextResponse } from "next/server";

/**
 * Natalyx, Inc. is now Younify Health, Inc. Every request to this site,
 * whatever its path, is sent permanently to the Younify Health home page.
 *
 * The path and query string are dropped on purpose: the Natalyx pages have no
 * Younify Health equivalent, and old links may carry retired query values.
 */
export function middleware() {
  return NextResponse.redirect("https://younify.health/", 308);
}

export const config = {
  matcher: ["/", "/:path*"],
};
