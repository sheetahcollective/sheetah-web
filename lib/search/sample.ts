import type { Keyword } from "@/lib/keywords";
import type { SearchResult } from "./types";

// Made-up results that show how search will look. None of these businesses
// are real; every card on the page is labeled as a sample.
const NAMES = [
  ["The Long Exhale", "Studio"],
  ["Willow & Stone", "Practitioner"],
  ["The Gilded Eye", "Shop"],
  ["Ember & Ash", "Shop"],
  ["Still Point Studio", "Studio"],
  ["Quiet Hour", "Practitioner"],
] as const;

const BLURBS: Record<string, string> = {
  Studio: "Small groups, evening sessions, beginners welcome.",
  Practitioner: "One-to-one sessions, in person or online.",
  Shop: "Local shop with readings and workshops on weekends.",
};

export function sampleResults(keyword: Keyword, place: string): SearchResult[] {
  const where = place || "near you";
  return NAMES.map(([name, kind], i) => ({
    id: `sample-${keyword.slug}-${i}`,
    name,
    kind,
    keyword: keyword.label,
    place: where,
    distance: `${[3, 4, 6, 8, 11, 14][i]} mi`,
    blurb: `${keyword.label}. ${BLURBS[kind]}`,
  }));
}
