import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

const CACHEABLE_PATHS = [
  "/_next/static",
  "/_next/image",
  "/fonts",
  "/og-image.png",
  "/icon.svg",
  "/evpulse-polls.js",
  "/robots.txt",
  "/sitemap.xml",
  "/manifest.webmanifest",
];

export async function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // Serve only the exact IndexNow ownership proof. The public repo holds its digest.
  const match = /^\/([0-9a-f]{48})\.txt$/.exec(pathname);
  if (match) {
    const hash = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(match[1]));
    const hex = Array.from(new Uint8Array(hash), b => b.toString(16).padStart(2, "0")).join("");
    if (hex === "2150f63c35b1aa1ee8aa4977f913a99156369232d0a977fd6bcbfd4c122b4e8c") {
      return new NextResponse(match[1], { headers: { "Content-Type": "text/plain; charset=utf-8", "X-Robots-Tag": "noindex" } });
    }
  }

  const isCacheable = CACHEABLE_PATHS.some(
    (path) => pathname === path || pathname.startsWith(path),
  );

  if (pathname.startsWith("/admin") || pathname.startsWith("/api")) {
    return NextResponse.next();
  }

  if (isCacheable) {
    const response = NextResponse.next();
    response.headers.set(
      "Cache-Control",
      "public, max-age=31536000, immutable",
    );
    return response;
  }

  const response = NextResponse.next();
  response.headers.set(
    "Cache-Control",
    "public, s-maxage=300, stale-while-revalidate=600",
  );
  return response;
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico).*)"],
};
