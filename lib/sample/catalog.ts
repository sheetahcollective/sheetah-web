// Sample experiences and products for bundles (decided Dec 16: every match
// shows one related experience plus 1 to 3 related products, each addable to
// the cart, plus "Add all as a bundle"). Everything here is made up. Real
// items come from partners' listings and affiliate shops once they're live.

import type { KeywordGroup } from "@/lib/keywords";

export type ItemKind = "experience" | "product";

export type CatalogItem = {
  id: string;
  kind: ItemKind;
  name: string;
  /** Who sells it: a partner for experiences, a shop or brand for products. */
  seller: string;
  price: number;
  /** One short line: when and where for experiences, what it is for products. */
  detail: string;
  /** Average rating out of 5, shown in crystals. */
  rating: number;
  ratingCount: number;
  groups: KeywordGroup[];
};

export const CATALOG: CatalogItem[] = [
  // Experiences
  { id: "exp-sound-evening", kind: "experience", name: "Evening sound bath", seller: "Slow Tide Sound Room", price: 35, detail: "Thu 7:00 PM · 75 min · 6 mi", rating: 4.8, ratingCount: 42, groups: ["Energy and sound"] },
  { id: "exp-reiki-intro", kind: "experience", name: "Reiki session, first visit", seller: "Still Water Reiki", price: 60, detail: "Sat 11:00 AM · 50 min · 4 mi", rating: 4.9, ratingCount: 18, groups: ["Energy and sound", "Body therapies"] },
  { id: "exp-tarot-30", kind: "experience", name: "30-minute tarot reading", seller: "Hollow Oak Studio", price: 40, detail: "Any evening · online or in person", rating: 4.7, ratingCount: 63, groups: ["Spiritual and intuitive"] },
  { id: "exp-breath-sunday", kind: "experience", name: "Sunday breathwork circle", seller: "Still Point Studio", price: 25, detail: "Sun 10:00 AM · 60 min · 3 mi", rating: 4.6, ratingCount: 27, groups: ["Movement and mindfulness"] },
  { id: "exp-new-moon", kind: "experience", name: "New moon circle", seller: "Still Point Studio", price: 30, detail: "Next new moon · 7:30 PM · 3 mi", rating: 4.9, ratingCount: 51, groups: ["Circles and ceremony"] },
  { id: "exp-herb-walk", kind: "experience", name: "Herbal tea blending class", seller: "Thistle & Smoke", price: 45, detail: "Sat 2:00 PM · 90 min · 8 mi", rating: 4.5, ratingCount: 12, groups: ["Holistic health", "Shops"] },
  // Online sessions from Michigan partners (Dec 17: they can match anyone in the U.S.)
  { id: "exp-reiki-distance", kind: "experience", name: "Distance reiki over video", seller: "Still Water Reiki", price: 50, detail: "Online · 45 min · weekday evenings, Eastern time", rating: 4.8, ratingCount: 22, groups: ["Energy and sound"] },
  { id: "exp-breath-online", kind: "experience", name: "Online breathwork circle", seller: "Still Point Studio", price: 15, detail: "Online · Sun 10:00 AM Eastern · 60 min", rating: 4.7, ratingCount: 31, groups: ["Movement and mindfulness", "Circles and ceremony"] },

  // Products
  { id: "prd-candle-lav", kind: "product", name: "Lavender and cedar candle", seller: "Thistle & Smoke", price: 24, detail: "Hand-poured soy, 8 oz", rating: 4.7, ratingCount: 88, groups: ["Energy and sound", "Circles and ceremony", "Movement and mindfulness"] },
  { id: "prd-eye-mask", kind: "product", name: "Weighted silk eye pillow", seller: "Lantern & Moth", price: 28, detail: "Flax and lavender fill", rating: 4.6, ratingCount: 34, groups: ["Energy and sound", "Movement and mindfulness", "Body therapies"] },
  { id: "prd-amethyst", kind: "product", name: "Amethyst palm stone", seller: "Lantern & Moth", price: 18, detail: "About 2 inches, polished", rating: 4.8, ratingCount: 120, groups: ["Energy and sound", "Spiritual and intuitive", "Shops"] },
  { id: "prd-journal", kind: "product", name: "Moon cycle journal", seller: "Lantern & Moth", price: 22, detail: "Undated, 13 moons", rating: 4.5, ratingCount: 47, groups: ["Spiritual and intuitive", "Circles and ceremony", "Movement and mindfulness"] },
  { id: "prd-deck", kind: "product", name: "Beginner tarot deck", seller: "Hollow Oak Studio", price: 32, detail: "78 cards and guidebook", rating: 4.4, ratingCount: 29, groups: ["Spiritual and intuitive"] },
  { id: "prd-tea", kind: "product", name: "Calm evening herbal tea", seller: "Thistle & Smoke", price: 14, detail: "Chamomile, lemon balm, 20 bags", rating: 4.7, ratingCount: 76, groups: ["Holistic health", "Body therapies", "Shops"] },
  { id: "prd-oil", kind: "product", name: "Roll-on calming oil", seller: "Thistle & Smoke", price: 16, detail: "Lavender and frankincense, 10 ml", rating: 4.3, ratingCount: 21, groups: ["Holistic health", "Body therapies", "Circles and ceremony"] },
  { id: "prd-cacao", kind: "product", name: "Ceremonial cacao", seller: "Thistle & Smoke", price: 26, detail: "8 oz, unsweetened", rating: 4.8, ratingCount: 39, groups: ["Circles and ceremony"] },
];

export function itemById(id: string): CatalogItem | undefined {
  return CATALOG.find((i) => i.id === id);
}

/** experience is left out when there's no partner to book (Dec 17: products ship anywhere). */
export type Bundle = { experience?: CatalogItem; products: CatalogItem[] };

/**
 * One related experience and 1 to 3 related products for a keyword group.
 * Sample logic: first matching experience, then up to three matching products,
 * best rated first. Swap for real matching once partners and shops are live.
 */
export function bundleFor(group: KeywordGroup, maxProducts = 3): Bundle {
  const experience = CATALOG.find((i) => i.kind === "experience" && i.groups.includes(group)) ?? CATALOG[0];
  const products = CATALOG.filter((i) => i.kind === "product" && i.groups.includes(group))
    .sort((a, b) => b.rating - a.rating)
    .slice(0, Math.max(1, Math.min(3, maxProducts)));
  return { experience, products: products.length ? products : [CATALOG.find((i) => i.kind === "product")!] };
}

export const money = (n: number) => `$${n.toFixed(n % 1 ? 2 : 0)}`;
