// Sample "Saved" and "Been there" lists for the preview. Invented names only.

import type { Glyph } from "@/components/Art";

export type SavedItem = { id: string; name: string; line: string; match: number; savedAgo: string; glyph: Glyph; tint: string; q: string };
export type Visit = { id: string; name: string; what: string; when: string; reviewed: boolean; glyph: Glyph; tint: string };

export const SAVED: SavedItem[] = [
  { id: "slow-tide", name: "Slow Tide Sound Room", line: "Sound bath · evenings · 6 mi", match: 94, savedAgo: "4 days ago", glyph: "wave", tint: "tint-1", q: "Sound bath" },
  { id: "still-water", name: "Still Water Reiki", line: "Reiki · first visits · 4 mi", match: 91, savedAgo: "a week ago", glyph: "sun", tint: "tint-2", q: "Reiki" },
  { id: "two-moons", name: "Two Moons Circle", line: "Moon circle · next one Sunday · 3 mi", match: 88, savedAgo: "a week ago", glyph: "moon", tint: "tint-3", q: "Moon circle" },
  { id: "lantern", name: "Lantern & Moth", line: "Crystals and tarot nights · 6 mi", match: 86, savedAgo: "two weeks ago", glyph: "eye", tint: "tint-1", q: "Crystal shop" },
  { id: "juniper", name: "The Juniper Room", line: "Yoga nidra · Sunday nights · 8 mi", match: 83, savedAgo: "two weeks ago", glyph: "moon", tint: "tint-2", q: "Yoga" },
  { id: "copper", name: "Copper Kettle Herbs", line: "Sleep teas · 5 mi", match: 79, savedAgo: "last month", glyph: "leaf", tint: "tint-3", q: "Herb shop" },
];

export const VISITS: Visit[] = [
  { id: "hollow-oak", name: "Hollow Oak Studio", what: "Sound healing, one to one", when: "Tuesday evening", reviewed: false, glyph: "moon", tint: "tint-2" },
  { id: "thistle", name: "Thistle & Smoke", what: "Bought a lavender candle", when: "Last Saturday", reviewed: true, glyph: "leaf", tint: "tint-3" },
  { id: "morning-star", name: "Morning Star Tarot", what: "Thirty-minute reading", when: "Nov 28", reviewed: true, glyph: "star", tint: "tint-1" },
  { id: "riverbend", name: "Riverbend Yoga", what: "Slow flow class", when: "Nov 19", reviewed: false, glyph: "wave", tint: "tint-2" },
];
