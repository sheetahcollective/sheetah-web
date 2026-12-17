import type { Keyword } from "@/lib/keywords";
import type { SearchResult } from "./types";

// Made-up results that show how search will look. None of these businesses
// are real; every card on the page is labeled as a sample.
const NAMES = [
  ["Slow Tide Sound Room", "Studio"],
  ["Hollow Oak Studio", "Practitioner"],
  ["Lantern & Moth", "Shop"],
  ["Thistle & Smoke", "Shop"],
  ["Still Point Studio", "Studio"],
  ["Still Water Reiki", "Practitioner"],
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

// Made-up "Found on the web" picks for Ask Sheetah, kept apart from the
// partner names above so a sample web pick never looks like a partner.
const WEB_NAMES = [
  ["Juniper Hollow Wellness", "Studio"],
  ["Blue Heron Healing Arts", "Practitioner"],
  ["The Quiet Fern", "Studio"],
  ["Driftwood Moon Collective", "Practitioner"],
] as const;

export function sampleWebPicks(keyword: Keyword, place: string): SearchResult[] {
  const where = place || "near you";
  return WEB_NAMES.map(([name, kind], i) => ({
    id: `web-${keyword.slug}-${i}`,
    name,
    kind,
    keyword: keyword.label,
    place: where,
    blurb: `${keyword.label} in ${where}. ${BLURBS[kind]}`,
  }));
}
