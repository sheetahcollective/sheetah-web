import type { Keyword } from "@/lib/keywords";
import type { SearchResponse } from "./types";
import { sampleResults, sampleWebPicks } from "./sample";
import { inMichigan, parsePlace } from "@/lib/place";
import { isClinical, norm } from "@/lib/events/core";
import { braveSearch } from "./brave";

/**
 * Runs a search for one keyword from the closed list, near a place.
 *
 * Live when SEARCH_PROVIDER is "brave" and SEARCH_PROVIDER_API_KEY holds a Brave Search
 * key (both set in Vercel's environment variables, never in the code). The key is only
 * read here, on the server, so it never reaches the browser. With no key, or if Brave
 * can't answer (for example the month's free credit has run out), this returns sample
 * results, which the site labels as samples.
 */
export async function runSearch(keyword: Keyword, place: string): Promise<SearchResponse> {
  const provider = process.env.SEARCH_PROVIDER?.trim().toLowerCase();
  const key = process.env.SEARCH_PROVIDER_API_KEY?.trim();
  const parsed = parsePlace(place);

  if (provider === "brave" && key) {
    try {
      const results = await braveSearch(keyword, parsed?.label ?? place, key);
      return { mode: "live", provider: "brave", results };
    } catch (err) {
      console.error("Brave search didn't answer, showing samples:", err instanceof Error ? err.message : err);
    }
  }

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
    // Mary, Dec 18: website only, so live picks with no website are left out
    .filter((r) => live.mode !== "live" || !!r.website)
    .slice(0, Math.max(2, Math.min(3, n)));
  return { ...live, results };
}
