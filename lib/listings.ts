import data from "@/data/listings.json";

// Free, unclaimed Michigan listings. Only four public fields are kept:
// name, city, phone and category. Generate data/listings.json with
// `npm run import-listings -- path/to/public-listings.csv`.

export type Listing = {
  id: string;
  name: string;
  city: string;
  phone: string;
  category: string;
  /** True when the listing's details were checked by phone or web before import. */
  verified?: boolean;
};

/**
 * Which listings the site shows. Open decision: all 341, or only the 45 that
 * were checked. Change "all" to "verified" to show only the checked ones.
 */
export const SHOW_LISTINGS = "all" as "all" | "verified";

const ALL: Listing[] = (data as Listing[]).slice().sort((a, b) => a.name.localeCompare(b.name));
export const LISTINGS: Listing[] = SHOW_LISTINGS === "verified" ? ALL.filter((l) => l.verified) : ALL;

export function listingById(id: string | undefined): Listing | undefined {
  return id ? LISTINGS.find((l) => l.id === id) : undefined;
}

export const LISTING_CITIES = Array.from(new Set(LISTINGS.map((l) => l.city).filter(Boolean))).sort();
export const LISTING_CATEGORIES = Array.from(new Set(LISTINGS.map((l) => l.category).filter(Boolean))).sort();

// Which directory category fits each keyword group.
const GROUP_TO_CATEGORY: Record<string, string> = {
  "Energy and sound": "metaphysical",
  "Spiritual and intuitive": "metaphysical",
  "Circles and ceremony": "metaphysical",
  Shops: "metaphysical",
  "Movement and mindfulness": "yoga",
  "Body therapies": "massage",
  "Holistic health": "wellness",
  Retreats: "wellness",
  Products: "metaphysical",
  // Lodging: only listings whose name says so (no directory category for stays yet).
};

/**
 * Michigan listings for a search keyword: listings whose name mentions the
 * keyword come first, then others in the keyword's broad category.
 */
export function listingsForKeyword(keyword: { label: string; group: string; aliases?: string[] }): Listing[] {
  const words = [keyword.label, ...(keyword.aliases ?? [])]
    .flatMap((s) => s.toLowerCase().split(/\s+/))
    .filter((w) => w.length > 3 && !["reading", "healing", "therapy", "shop", "shops", "stay", "wellness"].includes(w));
  const cat = GROUP_TO_CATEGORY[keyword.group];
  const byName = LISTINGS.filter((l) => words.some((w) => l.name.toLowerCase().includes(w)));
  const byCat = cat ? LISTINGS.filter((l) => l.category.toLowerCase().includes(cat) && !byName.includes(l)) : [];
  return [...byName, ...byCat];
}
