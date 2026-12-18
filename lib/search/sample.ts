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

// Dec 17 (Mary): retreats, places to stay and things to buy get their own
// made-up samples, so a search for a cabin doesn't show a reiki studio.
const NAMES_BY_GROUP: Record<string, readonly (readonly [string, SearchResult["kind"]])[]> = {
  Retreats: [
    ["Bright Meadow Retreats", "Retreat"],
    ["Quiet Harbor Gatherings", "Retreat"],
    ["Wild Fern Weekends", "Retreat"],
    ["Maple Rest Retreat House", "Lodging"],
    ["Still Point Studio", "Studio"],
    ["Moonmilk Retreat Co.", "Retreat"],
  ],
  Lodging: [
    ["Hearthstone Cabins", "Lodging"],
    ["Fernlight Cabins", "Lodging"],
    ["The Slow Morning Inn", "Lodging"],
    ["Sunrise Hollow Retreats", "Retreat"],
    ["Birchwater Lodge and Sauna", "Lodging"],
    ["Owl Hill Hideaway", "Lodging"],
  ],
  Products: [
    ["Moss & Ember", "Shop"],
    ["Little Comet Goods", "Shop"],
    ["Nine Moons Goods", "Shop"],
    ["Starfall Supply", "Shop"],
    ["Hollow Oak Studio", "Practitioner"],
    ["The Velvet Raven", "Shop"],
  ],
};

const BLURBS: Record<string, string> = {
  Studio: "Small groups, evening sessions, beginners welcome.",
  Practitioner: "One-to-one sessions, in person or online.",
  Shop: "Local shop with readings and workshops on weekends.",
  Retreat: "Small-group weekends with meals, quiet time and room to rest.",
  Lodging: "Quiet rooms and cabins for a few nights away.",
};

const PRODUCT_BLURB = "Ships anywhere in the U.S. Gift wrap on request.";

// Dec 18 (Mary): outside Michigan, sample results stand in for what the search
// service would find in their city, so they never reuse Michigan partner names.
const ELSEWHERE_NAMES_BY_GROUP: Record<string, readonly (readonly [string, SearchResult["kind"]])[]> = {
  Retreats: [
    ["Sunwell Retreat Weekends", "Retreat"],
    ["The Gathering Barn", "Retreat"],
    ["Little Lantern Retreats", "Retreat"],
    ["Clearwater Rest Retreats", "Retreat"],
    ["Pine Hush Cabins", "Lodging"],
    ["Wren House Studio", "Studio"],
  ],
  Lodging: [
    ["Pine Hush Cabins", "Lodging"],
    ["The Linden Guesthouse", "Lodging"],
    ["Starwater Eco Lodge", "Lodging"],
    ["Sunwell Retreat Weekends", "Retreat"],
    ["Quiet Acre Inn", "Lodging"],
    ["Cloudberry Cabins", "Lodging"],
  ],
  Products: [
    ["Copper Moon Mercantile", "Shop"],
    ["Wildroot Apothecary Goods", "Shop"],
    ["Opal & Ash", "Shop"],
    ["Silver Fern Supply", "Shop"],
    ["The Moon Jar", "Shop"],
    ["Wren House Studio", "Studio"],
  ],
};
const ELSEWHERE_NAMES = [
  ["Juniper Hollow Wellness", "Studio"],
  ["Blue Heron Healing Arts", "Practitioner"],
  ["The Quiet Fern", "Studio"],
  ["Driftwood Moon Collective", "Practitioner"],
  ["Copper Moon Mercantile", "Shop"],
  ["Wren House Studio", "Studio"],
] as const;

export function sampleResults(keyword: Keyword, place: string, outsideMichigan = false): SearchResult[] {
  const where = place || "near you";
  const names = outsideMichigan
    ? ELSEWHERE_NAMES_BY_GROUP[keyword.group] ?? ELSEWHERE_NAMES
    : NAMES_BY_GROUP[keyword.group] ?? NAMES;
  return names.map(([name, kind], i) => ({
    id: `sample-${keyword.slug}-${i}`,
    name,
    kind,
    keyword: keyword.label,
    place: where,
    distance: `${[3, 4, 6, 8, 11, 14][i]} mi`,
    blurb: `${keyword.label}${outsideMichigan && place ? ` in ${place}` : ""}. ${keyword.group === "Products" && kind === "Shop" ? PRODUCT_BLURB : BLURBS[kind]}`,
  }));
}

// Made-up "Found on the web" picks for Ask Sheetah, kept apart from the
// partner names above so a sample web pick never looks like a partner.
const WEB_NAMES_BY_GROUP: Record<string, readonly (readonly [string, SearchResult["kind"]])[]> = {
  Retreats: [
    ["Sunwell Retreat Weekends", "Retreat"],
    ["The Gathering Barn", "Retreat"],
    ["Little Lantern Retreats", "Retreat"],
  ],
  Lodging: [
    ["Pine Hush Cabins", "Lodging"],
    ["The Linden Guesthouse", "Lodging"],
    ["Starwater Eco Lodge", "Lodging"],
  ],
  Products: [
    ["Copper Moon Mercantile", "Shop"],
    ["Wildroot Apothecary Goods", "Shop"],
    ["Opal & Ash", "Shop"],
  ],
};

const WEB_NAMES = [
  ["Juniper Hollow Wellness", "Studio"],
  ["Blue Heron Healing Arts", "Practitioner"],
  ["The Quiet Fern", "Studio"],
  ["Driftwood Moon Collective", "Practitioner"],
] as const;

export function sampleWebPicks(keyword: Keyword, place: string): SearchResult[] {
  const where = place || "near you";
  return (WEB_NAMES_BY_GROUP[keyword.group] ?? WEB_NAMES).map(([name, kind], i) => ({
    id: `web-${keyword.slug}-${i}`,
    name,
    kind,
    keyword: keyword.label,
    place: where,
    blurb: `${keyword.label} in ${where}. ${BLURBS[kind]}`,
  }));
}
