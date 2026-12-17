// Sample Sheetah partners in Michigan, for showing how matching works.
// Every name here is made up (the same made-up names the sample search and
// bundles use). Real partners replace these once they've been checked.
//
// Dec 17, 2026 (Mary): partners who offer online sessions match anyone in the
// U.S.; in-person sessions match people in Michigan. Retreats and stays are
// trips, so they're shown to anyone in the U.S. Shops that ship match anyone.

import type { KeywordGroup } from "@/lib/keywords";

export type Partner = {
  id: string;
  name: string;
  /** Michigan city the partner works from. */
  city: string;
  kind: "Practitioner" | "Studio" | "Shop" | "Retreat" | "Lodging";
  groups: KeywordGroup[];
  /** Practices they offer (keyword slugs). An exact practice match ranks first. */
  practices: string[];
  /** Catalog experience booked in person, if they see people in person. */
  inPerson?: string;
  /** Catalog experience booked online, if they offer one. */
  online?: string;
  /** Catalog products they ship anywhere in the U.S. */
  ships?: string[];
  rating: number;
  ratingCount: number;
  /** One line on why they're a good fit, in Sheetah's voice. */
  why: string;
};

export const PARTNERS: Partner[] = [
  {
    id: "slow-tide",
    name: "Slow Tide Sound Room",
    city: "Ferndale",
    kind: "Studio",
    groups: ["Energy and sound"],
    practices: ["sound-bath"],
    inPerson: "exp-sound-evening",
    rating: 4.8,
    ratingCount: 42,
    why: "They keep evening slots for people coming straight from work.",
  },
  {
    id: "still-water",
    name: "Still Water Reiki",
    city: "Ann Arbor",
    kind: "Practitioner",
    groups: ["Energy and sound", "Body therapies"],
    practices: ["reiki"],
    inPerson: "exp-reiki-intro",
    online: "exp-reiki-distance",
    rating: 4.9,
    ratingCount: 18,
    why: "Gentle with first-timers, and happy to do it over video if you'd rather stay in.",
  },
  {
    id: "hollow-oak",
    name: "Hollow Oak Studio",
    city: "Royal Oak",
    kind: "Practitioner",
    groups: ["Spiritual and intuitive"],
    practices: ["tarot-reading"],
    inPerson: "exp-tarot-30",
    online: "exp-tarot-30",
    rating: 4.7,
    ratingCount: 63,
    why: "Straight-talking readings, no doom. Plenty of people book them for a first one.",
  },
  {
    id: "still-point",
    name: "Still Point Studio",
    city: "Birmingham",
    kind: "Studio",
    groups: ["Movement and mindfulness", "Circles and ceremony"],
    practices: ["breathwork", "moon-circle"],
    inPerson: "exp-breath-sunday",
    online: "exp-breath-online",
    rating: 4.6,
    ratingCount: 27,
    why: "Small circles, so nobody gets lost in the back.",
  },
  {
    id: "thistle-smoke",
    name: "Thistle & Smoke",
    city: "Ypsilanti",
    kind: "Shop",
    groups: ["Holistic health", "Shops"],
    practices: ["herbalist"],
    inPerson: "exp-herb-walk",
    ships: ["prd-tea", "prd-candle-lav", "prd-oil", "prd-cacao"],
    rating: 4.5,
    ratingCount: 12,
    why: "A shop with a proper tea bench and people who know their herbs.",
  },
  {
    id: "lantern-moth",
    name: "Lantern & Moth",
    city: "Detroit",
    kind: "Shop",
    groups: ["Products", "Shops"],
    practices: ["crystals-and-stones", "tarot-decks", "candles", "incense", "singing-bowl", "journals", "meditation-cushion", "crystal-shop", "metaphysical-shop"],
    ships: ["prd-crystal-set", "prd-amethyst", "prd-deck", "prd-journal", "prd-bowl", "prd-incense", "prd-cushion", "prd-eye-mask"],
    rating: 4.8,
    ratingCount: 140,
    why: "They pack every order like a gift, and the crystals are the ones in the photos.",
  },
  {
    id: "lakelight",
    name: "Lakelight Retreats",
    city: "Saugatuck",
    kind: "Retreat",
    groups: ["Retreats", "Movement and mindfulness"],
    practices: ["wellness-retreat", "yoga-retreat", "womens-retreat", "meditation-retreat", "day-retreat"],
    inPerson: "ret-weekend-lake",
    online: "ret-online-day",
    rating: 4.9,
    ratingCount: 36,
    why: "Small groups, real food, and nobody makes you share in a circle if you'd rather not.",
  },
  {
    id: "cedar-hollow",
    name: "Cedar Hollow Retreat House",
    city: "Glen Arbor",
    kind: "Lodging",
    groups: ["Lodging", "Retreats"],
    practices: ["retreat-center", "wellness-stay", "eco-lodge", "wellness-resort"],
    inPerson: "stay-cedar-2night",
    rating: 4.8,
    ratingCount: 58,
    why: "Quiet cabins in the trees, no TV, and a sauna a short walk from the lake.",
  },
];
