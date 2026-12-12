import { NextResponse, type NextRequest } from "next/server";
import { deactivateRemembrance } from "@/lib/server/remembrances";
import { withBase } from "@/lib/site";

/**
 * One-click, no-questions unsubscribe — the link carried in every
 * remembrance email. The id is an unguessable UUID, so possession of
 * the link is the authorization.
 */
export function GET(req: NextRequest) {
  const id = req.nextUrl.searchParams.get("id") ?? "";
  const ended = id ? deactivateRemembrance(id) : false;
  // A relative Location keeps the visitor on whichever host they came
  // through (pharrgo.com proxies this app), and carries the base path.
  const target = withBase(`/aftercare${ended ? "?remembrance=ended" : ""}`);
  return new NextResponse(null, { status: 307, headers: { Location: target } });
}
