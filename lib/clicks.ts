// Counting click-throughs to businesses' websites (Mary, Dec 18: "we want to measure clicks").
// One row per click in the Supabase table link_clicks: which site, which link, the keyword and
// place searched, and where on Sheetah it was clicked. Nothing about the visitor is kept.
// Mary reads the counts in Supabase: Table Editor > clicks_by_site (or link_clicks for each click).

const str = (v: unknown, max: number) => (typeof v === "string" && v.trim() ? v.trim().slice(0, max) : null);

export function toClickRow(body: unknown): Record<string, unknown> | null {
  if (!body || typeof body !== "object") return null;
  const b = body as Record<string, unknown>;
  const raw = str(b.url, 500);
  if (!raw) return null;
  let u: URL;
  try {
    u = new URL(raw);
  } catch {
    return null;
  }
  if (u.protocol !== "https:" && u.protocol !== "http:") return null;
  const source = b.source === "search" || b.source === "ask" ? b.source : "other";
  return {
    site: u.hostname.replace(/^www\./, "").toLowerCase().slice(0, 200),
    url: u.toString().slice(0, 500),
    name: str(b.name, 200),
    keyword: str(b.keyword, 80),
    place: str(b.place, 80),
    source,
    page: str(b.page, 200),
  };
}
