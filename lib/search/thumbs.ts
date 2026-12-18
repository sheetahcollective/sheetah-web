import { picFor, type Pic } from "@/lib/images";

// Mary, Dec 18: show each business's own photo when the search service sends one. Only when
// it doesn't, a Sheetah photo for that kind of place stands in, and no stand-in photo repeats
// within one list (so ten sound baths don't share one picture).
const FAMILIES: Pic[][] = [
  ["sound-bath", "meditation", "breathwork", "studio", "energy", "retreat"],
  ["energy", "chakra", "sound-bath", "meditation", "candle", "studio"],
  ["crystals", "products", "stones", "tarot", "candle", "herbs"],
  ["tarot", "psychic", "astrology", "candle", "crystals", "books"],
  ["doorway", "guide", "books", "tea", "candle", "meditation"],
  ["meditation", "yoga", "breathwork", "studio", "retreat", "candle"],
  ["stones", "oils", "herbs", "tea", "candle", "studio"],
  ["herbs", "tea", "oils", "cacao", "candle", "products"],
  ["doula", "tea", "doorway", "guide", "meditation", "candle"],
  ["moon-circle", "cacao", "candle", "meditation", "retreat", "sound-bath"],
  ["retreat", "lodging", "meditation", "yoga", "tea", "candle"],
];

export type Thumb = { src?: string; pic: Pic };

export function thumbsFor(items: { photo?: string; name: string; blurb: string }[], keywordSlug?: string): Thumb[] {
  const used = new Set<Pic>();
  return items.map((it) => {
    const pic = picFor(keywordSlug, it.name, it.blurb);
    if (it.photo) return { src: it.photo, pic };
    const family = FAMILIES.find((f) => f.includes(pic)) ?? [];
    const pick = [pic, ...family].find((x) => !used.has(x)) ?? pic;
    used.add(pick);
    return { pic: pick };
  });
}

/** Tags a link so the business can see Sheetah sent the visit. */
export function tagged(url: string): string {
  try {
    const u = new URL(url);
    u.searchParams.set("utm_source", "sheetah");
    u.searchParams.set("utm_medium", "referral");
    return u.toString();
  } catch {
    return url;
  }
}
