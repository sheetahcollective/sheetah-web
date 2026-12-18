import type { Keyword } from "@/lib/keywords";
import type { SearchResponse } from "./types";
import { sampleResults, sampleWebPicks } from "./sample";
import { inMichigan, parsePlace } from "@/lib/place";
import { isClinical, norm } from "@/lib/events/core";

/**
 * Runs a search for one keyword from the closed list, near a place.
 *
 * Until a search provider is chosen and its billing is on, this returns
 * sample results. To go live:
 *   1. Add an adapter in lib/search/ for the chosen provider (for example
 *      Google Places text search, or Gemini with Google Search grounding).
 *   2. Set SEARCH_PROVIDER and SEARCH_PROVIDER_API_KEY in Vercel's
 *      environment variables (never in the code).
 *   3. Call the adapter below when SEARCH_PROVIDER matches it.
 * The key is only read here, on the server, so it never reaches the browser.
 */
export async function runSearch(keyword: Keyword, place: string): Promise<SearchResponse> {
  const provider = process.env.SEARCH_PROVIDER?.trim();
  const key = process.env.SEARCH_PROVIDER_API_KEY?.trim();

  if (provider && key) {
    // No adapter is wired in yet, so fall through to samples.
    // Example: if (provider === "google-places") return googlePlaces(keyword, place, key);
  }

  const parsed = parsePlace(place);
  return { mode: "sample", results: sampleResults(keyword, parsed?.label ?? place, !!parsed && !inMichigan(parsed)) };
}

/**
 * Two or three "Found on the web" picks for Ask Sheetah (Dec 17, 2026).
 * Taken from the same nationwide search, with clinical listings and Sheetah's
 * own partners left out. Each result is shown as the search service returned
 * it (name, place, its own snippet, its own link), in Sheetah's order, and is
 * never stored. Brave's API terms (checked Dec 17) allow showing results
 * beside your own content and don't address reordering; they forbid storing
 * results and making derivative works of them, so Sheetah doesn't rewrite them.
 */
export async function webPicks(keyword: Keyword, place: string, skip: string[] = [], n = 3): Promise<SearchResponse> {
  const live = await runSearch(keyword, place);
  const source = live.mode === "live" ? live.results : sampleWebPicks(keyword, place);
  const skipped = new Set(skip.map((s) => norm(s)));
  const results = source
    .filter((r) => !isClinical(norm(`${r.name} ${r.blurb}`)))
    .filter((r) => !skipped.has(norm(r.name)))
    .slice(0, Math.max(2, Math.min(3, n)));
  return { ...live, results };
}
