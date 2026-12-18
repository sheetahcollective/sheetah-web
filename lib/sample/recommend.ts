// Sample "profile that learns" (decided Dec 16): a signed-in member's
// searches, saves, bookings, purchases and ratings shape what Sheetah picks
// for them, including one clearly labeled wildcard. The logic here is simple
// sample scoring; a real model replaces it later. Members can see and clear
// every signal on /member/profile.

import type { KeywordGroup } from "@/lib/keywords";
import { KEYWORD_GROUPS } from "@/lib/keywords";
import { CATALOG, bundleFor, itemById, type Bundle, type CatalogItem } from "./catalog";

export type SignalKind = "search" | "save" | "booking" | "purchase" | "rating";

export type Signal = {
  id: string;
  kind: SignalKind;
  label: string;
  group: KeywordGroup;
  date: string;
  /** For bookings and purchases: the catalog item. */
  itemId?: string;
  /** For ratings: crystals given, 1 to 5. */
  crystals?: number;
};

const WEIGHT: Record<SignalKind, number> = { search: 1, save: 2, booking: 3, purchase: 2, rating: 1 };

export const SIGNAL_LABEL: Record<SignalKind, string> = {
  search: "You searched",
  save: "You saved",
  booking: "You booked",
  purchase: "You bought",
  rating: "You rated",
};

// Made-up history for the sample member.
export const SAMPLE_SIGNALS: Signal[] = [
  { id: "s1", kind: "search", label: "Sound bath near Royal Oak, MI", group: "Energy and sound", date: "Dec 12" },
  { id: "s2", kind: "search", label: "Reiki near Ferndale, MI", group: "Energy and sound", date: "Dec 9" },
  { id: "s3", kind: "search", label: "Moon circle near Detroit, MI", group: "Circles and ceremony", date: "Dec 2" },
  { id: "s4", kind: "save", label: "Hollow Oak Studio", group: "Spiritual and intuitive", date: "Nov 30" },
  { id: "s5", kind: "booking", label: "Evening sound bath at Slow Tide Sound Room", group: "Energy and sound", date: "Nov 21", itemId: "exp-sound-evening" },
  { id: "s6", kind: "booking", label: "New moon circle at Still Point Studio", group: "Circles and ceremony", date: "Dec 1", itemId: "exp-new-moon" },
  { id: "s7", kind: "purchase", label: "Amethyst palm stone from Lantern & Moth", group: "Shops", date: "Nov 21", itemId: "prd-amethyst" },
  { id: "s8", kind: "rating", label: "Evening sound bath", group: "Energy and sound", date: "Nov 22", itemId: "exp-sound-evening", crystals: 5 },
];

export function interests(signals: Signal[]) {
  const scores = new Map<KeywordGroup, number>();
  for (const s of signals) {
    let w = WEIGHT[s.kind];
    if (s.kind === "rating" && s.crystals !== undefined) w = s.crystals >= 4 ? 2 : s.crystals <= 2 ? -2 : 0;
    scores.set(s.group, (scores.get(s.group) ?? 0) + w);
  }
  return [...scores.entries()].filter(([, n]) => n > 0).sort((a, b) => b[1] - a[1]);
}

export type Pick = { item: CatalogItem; why: string };

export function recommend(signals: Signal[]): { bundle: Bundle | null; topGroup: KeywordGroup | null; mightLike: Pick[]; wildcard: Pick | null } {
  const ranked = interests(signals);
  const owned = new Set(signals.filter((s) => s.itemId && (s.kind === "booking" || s.kind === "purchase")).map((s) => s.itemId));
  const topGroup = ranked[0]?.[0] ?? null;
  const reasonFor = (g: KeywordGroup) => {
    const s = signals.find((x) => x.group === g && x.kind !== "rating");
    return s ? `Because ${SIGNAL_LABEL[s.kind].toLowerCase()} ${s.label}` : "Popular with members like you";
  };

  const bundle = topGroup ? bundleFor(topGroup) : null;
  const inBundle = new Set(bundle ? [...(bundle.experience ? [bundle.experience.id] : []), ...bundle.products.map((p) => p.id)] : []);

  const mightLike: Pick[] = [];
  for (const [g] of ranked) {
    for (const item of CATALOG.filter((i) => i.kind === "experience" || i.kind === "product")) {
      if (mightLike.length >= 3) break;
      if (!item.groups.includes(g) || owned.has(item.id) || inBundle.has(item.id) || mightLike.some((p) => p.item.id === item.id)) continue;
      mightLike.push({ item, why: reasonFor(g) });
    }
  }

  // Wildcard: the best-rated thing from an area the member hasn't touched.
  const seen = new Set(ranked.map(([g]) => g));
  const fresh = KEYWORD_GROUPS.filter((g) => !seen.has(g));
  const wildItem = CATALOG.filter((i) => (i.kind === "experience" || i.kind === "product") && i.groups.some((g) => fresh.includes(g)) && !owned.has(i.id) && !inBundle.has(i.id) && !mightLike.some((p) => p.item.id === i.id))
    .sort((a, b) => b.rating - a.rating)[0];
  const wildcard = wildItem ? { item: wildItem, why: "Something you haven't tried yet. Members who love sound baths often like it too." } : null;

  return { bundle, topGroup, mightLike, wildcard };
}

/** Past bookings and purchases that haven't been rated yet. */
export function reviewsDue(signals: Signal[]) {
  const rated = new Set(signals.filter((s) => s.kind === "rating").map((s) => s.itemId));
  return signals
    .filter((s) => (s.kind === "booking" || s.kind === "purchase") && s.itemId && !rated.has(s.itemId))
    .map((s) => ({ signal: s, item: itemById(s.itemId!)! }))
    .filter((x) => x.item);
}
