import type { Keyword } from "@/lib/keywords";
import type { SearchResponse } from "./types";
import { sampleResults } from "./sample";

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

  return { mode: "sample", results: sampleResults(keyword, place) };
}
