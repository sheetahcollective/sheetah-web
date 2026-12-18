// Brave Search adapter (Mary picked Brave, Dec 18, 2026).
//
// One web search per call: "<keyword> near <place>", U.S. results, strict safe search.
// The key comes from SEARCH_PROVIDER_API_KEY on the server and never reaches the browser.
// Results are shown as Brave sends them (title, the page's own description, its link and its
// thumbnail) and are never stored, as Brave's API terms ask. Sheetah only shows the website
// link (Mary, Dec 18: no phone or directions, so the clicks come through Sheetah).

import type { Keyword } from "@/lib/keywords";
import type { SearchResult } from "./types";

const ENDPOINT = "https://api.search.brave.com/res/v1/web/search";

// Social networks and encyclopedias aren't places to go, so they're left out.
const SKIP_HOST = /(^|\.)(facebook|instagram|tiktok|pinterest|twitter|x|youtube|reddit|linkedin|quora|wikipedia|wikihow)\.(com|org)$/i;

// Review sites, directories and listing sites send the click to someone else's list, not to
// the business, so they're left out too (Mary, Dec 18: clicks should reach the business).
const DIRECTORY_HOST = /(^|\.)(yelp|tripadvisor|lessons|thumbtack|atly|yellowpages|mapquest|groupon|classpass|mindbodyonline|bookretreats|retreat|eventbrite|meetup|allevents|nextdoor|angi|bbb|foursquare|zocdoc|psychologytoday)\.(com|org|guru|in)$/i;

// "Top 10 ..." and "The best ... in Austin" pages are round-ups, not a place to go
const ROUNDUP = /\b(top|best)\s+\d+\b|\b\d+\s+best\b|^\s*the\s+best\b/i;

// A phone number in the page's description isn't shown (Mary, Dec 18: website only, no phone)
const PHONE = /(\+?1[\s.-]?)?\(?\d{3}\)?[\s.-]\d{3}[\s.-]\d{4}/;

function clean(s: unknown): string {
  return String(s ?? "")
    .replace(/<[^>]*>/g, "")
    .replace(/&amp;/g, "&")
    .replace(/&quot;/g, '"')
    .replace(/&#x27;|&#39;/g, "'")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&nbsp;/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function kindFor(k: Keyword): SearchResult["kind"] {
  if (k.group === "Retreats") return "Retreat";
  if (k.group === "Lodging") return "Lodging";
  if (k.group === "Shops" || k.group === "Products") return "Shop";
  if (k.group === "Circles and ceremony") return "Event";
  return "Practitioner";
}

type BraveWebResult = {
  title?: string;
  url?: string;
  description?: string;
  thumbnail?: { src?: string };
};

export async function braveSearch(keyword: Keyword, place: string, key: string): Promise<SearchResult[]> {
  const url = new URL(ENDPOINT);
  url.searchParams.set("q", place ? `${keyword.label} near ${place}` : keyword.label);
  url.searchParams.set("country", "US");
  url.searchParams.set("search_lang", "en");
  url.searchParams.set("count", "20");
  url.searchParams.set("safesearch", "strict");
  url.searchParams.set("result_filter", "web");

  const res = await fetch(url, {
    headers: { Accept: "application/json", "X-Subscription-Token": key },
    cache: "no-store",
    signal: AbortSignal.timeout(6000),
  });
  if (!res.ok) throw new Error(`Brave search failed: ${res.status}`);
  const json = (await res.json()) as { web?: { results?: BraveWebResult[] } };

  const perSite = new Map<string, number>();
  const out: SearchResult[] = [];
  for (const r of json.web?.results ?? []) {
    let link: URL;
    try {
      link = new URL(String(r.url ?? ""));
    } catch {
      continue;
    }
    if (link.protocol !== "https:" && link.protocol !== "http:") continue;
    const site = link.hostname.replace(/^www\./, "").toLowerCase();
    if (SKIP_HOST.test(site) || DIRECTORY_HOST.test(site)) continue;
    // At most two from any one site, so one directory can't fill the list
    const n = perSite.get(site) ?? 0;
    if (n >= 2) continue;
    perSite.set(site, n + 1);

    const name = clean(r.title).slice(0, 120);
    if (!name || ROUNDUP.test(name)) continue;
    const description = clean(r.description);
    let photo: string | undefined;
    try {
      const t = new URL(String(r.thumbnail?.src ?? ""));
      // Only Brave's own image service, which serves the page's picture through Brave
      if (t.protocol === "https:" && t.hostname === "imgs.search.brave.com") photo = t.toString();
    } catch {
      /* no picture */
    }
    out.push({
      id: `brave-${out.length}-${site}`,
      name,
      kind: kindFor(keyword),
      keyword: keyword.label,
      place: place || "U.S.",
      // Shown as Brave sent it, or left out when it holds a phone number
      blurb: PHONE.test(description) ? "" : description.slice(0, 240),
      website: link.toString(),
      site,
      photo,
    });
  }
  return out;
}
