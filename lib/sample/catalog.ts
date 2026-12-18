// Sample experiences and products for bundles (decided Dec 16: every match
// shows one related experience plus 1 to 3 related products, each addable to
// the cart, plus "Add all as a bundle"). Everything here is made up. Real
// items come from partners' listings and affiliate shops once they're live.

import type { KeywordGroup } from "@/lib/keywords";

// Dec 18 (Mary's call): "Take it home" bundles also carry a book and a
// playlist (layer two: books, music, art, travel). Books are bought; a
// playlist is free and never goes in the cart.
export type ItemKind = "experience" | "product" | "book" | "playlist";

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
  /** Keyword slugs this item is a direct answer to (a product search or match). */
  practices?: string[];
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
  // Retreats and stays (Dec 17: trips, so shown to anyone in the U.S.)
  { id: "ret-weekend-lake", kind: "experience", name: "Weekend lake retreat, meals included", seller: "Lakelight Retreats", price: 495, detail: "Fri to Sun · shared or private room · yoga, quiet time, lake swims", rating: 4.9, ratingCount: 36, groups: ["Retreats", "Lodging"], practices: ["wellness-retreat", "yoga-retreat", "womens-retreat", "meditation-retreat"] },
  { id: "ret-online-day", kind: "experience", name: "Online day retreat", seller: "Lakelight Retreats", price: 45, detail: "Online · Sat 10:00 AM to 3:00 PM Eastern · breaks built in", rating: 4.8, ratingCount: 19, groups: ["Retreats"], practices: ["day-retreat", "wellness-retreat", "meditation-retreat"] },
  { id: "stay-cedar-2night", kind: "experience", name: "Two-night cabin stay", seller: "Cedar Hollow Retreat House", price: 340, detail: "2 nights · sleeps 2 · sauna and lake access", rating: 4.8, ratingCount: 58, groups: ["Lodging", "Retreats"], practices: ["retreat-center", "wellness-stay", "eco-lodge", "wellness-resort"] },

  // Products
  { id: "prd-candle-lav", kind: "product", name: "Lavender and cedar candle", seller: "Thistle & Smoke", price: 24, detail: "Hand-poured soy, 8 oz", rating: 4.7, ratingCount: 88, groups: ["Energy and sound", "Circles and ceremony", "Movement and mindfulness", "Products"], practices: ["candles"] },
  { id: "prd-eye-mask", kind: "product", name: "Weighted silk eye pillow", seller: "Lantern & Moth", price: 28, detail: "Flax and lavender fill", rating: 4.6, ratingCount: 34, groups: ["Energy and sound", "Movement and mindfulness", "Body therapies", "Products", "Lodging", "Retreats"] },
  { id: "prd-amethyst", kind: "product", name: "Amethyst palm stone", seller: "Lantern & Moth", price: 18, detail: "About 2 inches, polished", rating: 4.8, ratingCount: 120, groups: ["Energy and sound", "Spiritual and intuitive", "Shops", "Products"], practices: ["crystals-and-stones"] },
  { id: "prd-journal", kind: "product", name: "Moon cycle journal", seller: "Lantern & Moth", price: 22, detail: "Undated, 13 moons", rating: 4.5, ratingCount: 47, groups: ["Spiritual and intuitive", "Circles and ceremony", "Movement and mindfulness", "Products"], practices: ["journals"] },
  { id: "prd-deck", kind: "product", name: "Beginner tarot deck", seller: "Hollow Oak Studio", price: 32, detail: "78 cards and guidebook", rating: 4.4, ratingCount: 29, groups: ["Spiritual and intuitive", "Products"], practices: ["tarot-decks"] },
  { id: "prd-tea", kind: "product", name: "Calm evening herbal tea", seller: "Thistle & Smoke", price: 14, detail: "Chamomile, lemon balm, 20 bags", rating: 4.7, ratingCount: 76, groups: ["Holistic health", "Body therapies", "Shops", "Products"], practices: ["herbal-tea"] },
  { id: "prd-oil", kind: "product", name: "Roll-on calming oil", seller: "Thistle & Smoke", price: 16, detail: "Lavender and frankincense, 10 ml", rating: 4.3, ratingCount: 21, groups: ["Holistic health", "Body therapies", "Circles and ceremony"] },
  { id: "prd-crystal-set", kind: "product", name: "Starter crystal set", seller: "Lantern & Moth", price: 34, detail: "Amethyst, rose quartz and clear quartz, with a card on each", rating: 4.8, ratingCount: 95, groups: ["Products", "Energy and sound", "Shops"], practices: ["crystals-and-stones"] },
  { id: "prd-bowl", kind: "product", name: "Brass singing bowl, 5 inch", seller: "Lantern & Moth", price: 58, detail: "With cushion and striker", rating: 4.7, ratingCount: 41, groups: ["Products", "Energy and sound"], practices: ["singing-bowl"] },
  { id: "prd-incense", kind: "product", name: "Cedar resin incense", seller: "Lantern & Moth", price: 12, detail: "30 sticks, low smoke", rating: 4.6, ratingCount: 63, groups: ["Products", "Circles and ceremony", "Retreats"], practices: ["incense"] },
  { id: "prd-cushion", kind: "product", name: "Buckwheat meditation cushion", seller: "Lantern & Moth", price: 48, detail: "Removable cotton cover, plum", rating: 4.7, ratingCount: 52, groups: ["Products", "Movement and mindfulness", "Retreats", "Lodging"], practices: ["meditation-cushion"] },
  // Dec 18: tools for the practice and culture-led merch (her list: biomats, sage kits, frequency devices, art prints)
  { id: "prd-tuning", kind: "product", name: "Tuning fork set with striker", seller: "Lantern & Moth", price: 42, detail: "Three forks in a cloth roll", rating: 4.6, ratingCount: 28, groups: ["Products", "Energy and sound", "Body therapies"], practices: ["singing-bowl"] },
  { id: "prd-mat", kind: "product", name: "Infrared crystal mat", seller: "Lantern & Moth", price: 389, detail: "Amethyst and tourmaline, full length, with carry bag", rating: 4.7, ratingCount: 17, groups: ["Products", "Body therapies", "Holistic health"], practices: ["crystals-and-stones"] },
  { id: "prd-sage-kit", kind: "product", name: "Cedar and lavender bundle kit", seller: "Thistle & Smoke", price: 22, detail: "Two bundles, a shell and a feather", rating: 4.7, ratingCount: 44, groups: ["Products", "Circles and ceremony", "Spiritual and intuitive"], practices: ["incense"] },
  { id: "prd-print", kind: "product", name: "Moon phases art print", seller: "Plum Line Print Studio", price: 30, detail: "11 by 14 inches, signed by the artist", rating: 4.9, ratingCount: 23, groups: ["Products", "Spiritual and intuitive", "Circles and ceremony"] },
  { id: "prd-cacao", kind: "product", name: "Ceremonial cacao", seller: "Thistle & Smoke", price: 26, detail: "8 oz, unsweetened", rating: 4.8, ratingCount: 39, groups: ["Circles and ceremony"] },

  // Books (Dec 18: layer two). Made-up titles from a made-up bookshop.
  { id: "bk-sound", kind: "book", name: "Listening In: a pocket guide to sound baths", seller: "Moon & Margin Books", price: 18, detail: "Paperback · 160 pages", rating: 4.7, ratingCount: 31, groups: ["Energy and sound", "Body therapies"] },
  { id: "bk-saturn", kind: "book", name: "Your Saturn Return, Gently", seller: "Moon & Margin Books", price: 21, detail: "Paperback · for the late-twenties wobble", rating: 4.8, ratingCount: 57, groups: ["Spiritual and intuitive"] },
  { id: "bk-evenings", kind: "book", name: "Lights Low: rituals for slower evenings", seller: "Moon & Margin Books", price: 19, detail: "Hardback · small enough for a bedside table", rating: 4.6, ratingCount: 40, groups: ["Holistic health", "Movement and mindfulness", "Shops"] },
  { id: "bk-moons", kind: "book", name: "Thirteen Moons: a circle keeper's notebook", seller: "Moon & Margin Books", price: 24, detail: "Paperback · prompts for each moon", rating: 4.8, ratingCount: 26, groups: ["Circles and ceremony"] },
  { id: "bk-retreat", kind: "book", name: "Go Quiet: how to pick a retreat", seller: "Moon & Margin Books", price: 17, detail: "Paperback · what to ask before you book", rating: 4.5, ratingCount: 14, groups: ["Retreats", "Lodging"] },

  // Playlists (Dec 18: layer two). Free, made up, never in the cart.
  { id: "pl-hum", kind: "playlist", name: "Low hum", seller: "Sheetah playlists", price: 0, detail: "Bowls, drones and long notes · 52 min", rating: 4.8, ratingCount: 112, groups: ["Energy and sound", "Body therapies", "Holistic health"] },
  { id: "pl-saturn", kind: "playlist", name: "Saturn return soundtrack", seller: "Sheetah playlists", price: 0, detail: "For the big feelings and the long drives · 1 hr 10 min", rating: 4.7, ratingCount: 64, groups: ["Spiritual and intuitive"] },
  { id: "pl-wind", kind: "playlist", name: "Wind down", seller: "Sheetah playlists", price: 0, detail: "Soft piano and rain · 45 min", rating: 4.9, ratingCount: 140, groups: ["Movement and mindfulness", "Shops"] },
  { id: "pl-moon", kind: "playlist", name: "Moon circle", seller: "Sheetah playlists", price: 0, detail: "Frame drums and voices · 38 min", rating: 4.7, ratingCount: 47, groups: ["Circles and ceremony"] },
  { id: "pl-road", kind: "playlist", name: "Road to the retreat", seller: "Sheetah playlists", price: 0, detail: "Windows-down songs · 1 hr 20 min", rating: 4.6, ratingCount: 33, groups: ["Retreats", "Lodging"] },
];

/** Things that can go in the cart: experiences, products and books, never a free playlist. */
export const isBuyable = (i: CatalogItem) => i.kind !== "playlist";

export const KIND_LABEL: Record<ItemKind, string> = {
  experience: "Experience",
  product: "Product",
  book: "Book",
  playlist: "Playlist",
};

export function itemById(id: string): CatalogItem | undefined {
  return CATALOG.find((i) => i.id === id);
}

/** experience is left out when there's no partner to book (Dec 17: products ship anywhere). */
export type Bundle = { experience?: CatalogItem; products: CatalogItem[]; book?: CatalogItem; playlist?: CatalogItem };

/**
 * One related experience and 1 to 3 related products for a keyword group.
 * Sample logic: first matching experience, then up to three matching products,
 * best rated first. Swap for real matching once partners and shops are live.
 */
export function bundleFor(group: KeywordGroup, maxProducts = 3): Bundle {
  // A product search pairs with things to buy, not a session someone didn't ask for.
  const experience = group === "Products" ? undefined : CATALOG.find((i) => i.kind === "experience" && i.groups.includes(group)) ?? CATALOG[0];
  const products = CATALOG.filter((i) => i.kind === "product" && i.groups.includes(group))
    .sort((a, b) => b.rating - a.rating)
    .slice(0, Math.max(1, Math.min(3, maxProducts)));
  // Dec 18: "Take it home" adds something to read and something to listen to.
  const book = CATALOG.find((i) => i.kind === "book" && i.groups.includes(group)) ?? CATALOG.find((i) => i.id === "bk-evenings");
  const playlist = CATALOG.find((i) => i.kind === "playlist" && i.groups.includes(group)) ?? CATALOG.find((i) => i.id === "pl-hum");
  return { experience, products: products.length ? products : [CATALOG.find((i) => i.kind === "product")!], book, playlist };
}

export const money = (n: number) => `$${n.toFixed(n % 1 ? 2 : 0)}`;

/** Products that answer a keyword directly (Dec 17: a product can be a match or search result on its own). */
export function productsFor(slug: string, group: KeywordGroup, n = 3): CatalogItem[] {
  const direct = CATALOG.filter((i) => i.kind === "product" && i.practices?.includes(slug));
  const near = CATALOG.filter((i) => i.kind === "product" && !direct.includes(i) && i.groups.includes(group) && i.groups.includes("Products"));
  return [...direct.sort((a, b) => b.rating - a.rating), ...near.sort((a, b) => b.rating - a.rating)].slice(0, n);
}
