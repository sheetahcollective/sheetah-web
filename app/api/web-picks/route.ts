// "Found on the web" picks for Ask Sheetah. Runs the nationwide search for one
// keyword from the closed list, near a place, and returns 2 or 3 results with
// clinical listings and Sheetah partners left out. Nothing is stored.

import { keywordBySlug } from "@/lib/keywords";
import { webPicks } from "@/lib/search/provider";
import { PARTNERS } from "@/lib/sample/partners";

export const dynamic = "force-dynamic";

export async function GET(req: Request) {
  const url = new URL(req.url);
  const keyword = keywordBySlug(url.searchParams.get("k") ?? "");
  const where = (url.searchParams.get("where") ?? "").slice(0, 60).trim();
  if (!keyword || !where) return Response.json({ mode: "sample", results: [] }, { status: keyword ? 200 : 400 });
  const res = await webPicks(keyword, where, PARTNERS.map((p) => p.name));
  return Response.json(res, { headers: { "Cache-Control": "private, no-store" } });
}
