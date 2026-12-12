/**
 * The app is served under this path prefix (next.config.ts `basePath`), so it
 * lives at pharrgo.com/work/legacy (pharrgo.com proxies the path to this
 * project). Next adds it to <Link>, router navigation and redirect(); plain
 * fetch() and <a href> calls go through withBase().
 */
export const BASE_PATH = "/work/legacy";

/** Prefix a root-relative path with the base path: withBase("/api/me"). */
export const withBase = (path: string) => `${BASE_PATH}${path}`;

const ORIGIN = (
  process.env.NEXT_PUBLIC_SITE_URL ||
  (process.env.VERCEL_ENV === "production"
    ? "https://pharrgo.com"
    : process.env.VERCEL_URL
      ? `https://${process.env.VERCEL_URL}`
      : "http://localhost:3000")
).replace(/\/$/, "");

/** Canonical site URL (origin + base path) for metadata, sitemaps, and share links. */
export const SITE_URL = ORIGIN.endsWith(BASE_PATH) ? ORIGIN : `${ORIGIN}${BASE_PATH}`;
