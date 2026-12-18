// How Ask Sheetah builds a match (Dec 17, 2026, Mary's plan):
//
//   1. Michigan partners first. In Michigan, partners who see people in person
//      plus those who meet online. Anywhere else in the U.S., only partners
//      who meet online. Every partner match is Sheetah Verified, bookable,
//      rated in crystals, and comes with a bundle.
//   2. Web picks second, labeled "Found on the web": when partner matches are
//      thin (fewer than two) or the visitor is outside Michigan. No booking,
//      no bundle, no crystal rating, clinical listings filtered out, shown as
//      the search service returned them, never stored.
//   3. Outside Michigan, a "Bring Sheetah to your city" sign-up.
//
// Dec 17 (Mary: "be sure to add lodging, retreats, and products"):
//   - Retreats and stays are trips, so Michigan ones are shown to anyone in
//     the U.S. as worth the trip, with web picks nearer to home underneath.
//   - Products are a match on their own: things from Michigan shops Sheetah
//     has checked, shipped anywhere in the U.S.

import { KEYWORDS, keywordBySlug, matchKeyword, type Keyword } from "@/lib/keywords";
import { PARTNERS, type Partner } from "@/lib/sample/partners";
import { productsFor, type CatalogItem } from "@/lib/sample/catalog";

export type PartnerMatch = { partner: Partner; mode: "in person" | "online" | "trip"; experienceId: string };

export type MatchPlan = {
  keyword: Keyword;
  inMichigan: boolean;
  partners: PartnerMatch[];
  /** For a product search: things to buy, from shops that ship anywhere in the U.S. */
  products: CatalogItem[];
  /** Add web picks under the partners. */
  wantWeb: boolean;
  /** Show the "Bring Sheetah to your city" sign-up. */
  waitlist: boolean;
};

/** The Ask page's feeling chips, and the practice each one starts from. */
export const FEELING_KEYWORD: Record<string, string> = {
  "Can't switch off": "sound-bath",
  "Can't sleep": "reiki",
  Stuck: "tarot-reading",
  Grieving: "moon-circle",
  Curious: "astrology-reading",
  "Want to celebrate": "cacao-ceremony",
};

// Everyday words people type, and the practice they most often lead to.
const HINTS: [RegExp, string][] = [
  [/saturn|retrograde|birth chart|my chart|horoscope/, "astrology-reading"],
  [/sleep|insomnia|awake at night/, "reiki"],
  [/stress|anxious|wired|switch off|overwhelm|tense|burn(ed|t)? ?out/, "sound-bath"],
  [/stuck|lost|direction|decision|what next/, "tarot-reading"],
  [/grief|grieving|loss|lonely|alone/, "moon-circle"],
  [/breath|panic|calm down/, "breathwork"],
  [/sore|ache|tight|back|neck|shoulder/, "massage"],
  [/celebrat|birthday|new chapter/, "cacao-ceremony"],
  [/get ?away|escape|weekend away|reset|recharge|retreat/, "wellness-retreat"],
  [/somewhere to stay|place to stay|lodging|cabin|hotel|overnight/, "wellness-stay"],
  [/gift|present for|something to buy|shop for|buy (a|some)/, "crystals-and-stones"],
];

/** The practice to match on, from the chip they picked or what they typed. */
export function keywordFor(feeling: string, text: string): Keyword {
  const fromChip = feeling ? keywordBySlug(FEELING_KEYWORD[feeling] ?? "") : null;
  if (fromChip) return fromChip;
  const t = text.toLowerCase();
  const exact = matchKeyword(text);
  if (exact) return exact;
  const named = KEYWORDS.find((k) => [k.label, ...(k.aliases ?? [])].some((w) => w.length > 3 && t.includes(w.toLowerCase())));
  if (named) return named;
  const hint = HINTS.find(([re]) => re.test(t));
  return keywordBySlug(hint ? hint[1] : "sound-bath")!;
}

const TRIPS = new Set(["Retreats", "Lodging"]);
const SHOP_GOODS: Record<string, string> = { "crystal-shop": "crystals-and-stones", "metaphysical-shop": "tarot-decks", "herb-shop": "herbal-tea" };

export function planMatch(keyword: Keyword, inMichigan: boolean): MatchPlan {
  if (keyword.group === "Products") {
    const products = productsFor(keyword.slug, keyword.group, 3);
    return { keyword, inMichigan, partners: [], products, wantWeb: products.length === 0, waitlist: false };
  }
  // Outside Michigan, a shop search is really a shopping search: show what
  // Michigan shops ship, instead of telling them no shop is near.
  if (keyword.group === "Shops" && !inMichigan) {
    const products = productsFor(SHOP_GOODS[keyword.slug] ?? keyword.slug, "Products", 3);
    if (products.length > 0) return { keyword, inMichigan, partners: [], products, wantWeb: false, waitlist: false };
  }
  const trip = TRIPS.has(keyword.group);
  const fits = PARTNERS.filter((p) => p.practices.includes(keyword.slug) || p.groups.includes(keyword.group))
    // Partners who offer the exact practice come before ones in the same family.
    .sort((a, b) => Number(b.practices.includes(keyword.slug)) - Number(a.practices.includes(keyword.slug)));
  const partners: PartnerMatch[] = [];
  for (const p of fits) {
    if (p.online && keyword.slug === "day-retreat") partners.push({ partner: p, mode: "online", experienceId: p.online });
    else if (inMichigan && p.inPerson) partners.push({ partner: p, mode: "in person", experienceId: p.inPerson });
    else if (!inMichigan && trip && p.inPerson) partners.push({ partner: p, mode: "trip", experienceId: p.inPerson });
    // Dec 18 (Mary): outside Michigan, an online partner only shows when they
    // offer the exact practice asked for, so a sound bath search never turns
    // into a Michigan reiki session. Web picks near them come first on the page.
    else if (p.online && (inMichigan || p.practices.includes(keyword.slug))) partners.push({ partner: p, mode: "online", experienceId: p.online });
  }
  const top = partners.slice(0, 2);
  return {
    keyword,
    inMichigan,
    partners: top,
    products: [],
    wantWeb: !inMichigan || top.length < 2,
    waitlist: !inMichigan,
  };
}
