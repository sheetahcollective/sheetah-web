// Pictures for every image spot (Dec 17). Mary asked for real people and things so the site
// feels warm, not cold. Each spot shows a free Pexels photo (free for commercial use, no fee,
// credit not required but listed in public/img/CREDITS.md). Pexels serves the image at the
// size we ask for. If a photo ever fails to load, the original illustration in
// public/img/art/<name>.svg (made by scripts/make-art.py) shows instead.

export type Pic =
  | "astrology" | "books" | "breathwork" | "cacao" | "candle" | "chakra" | "crystals" | "doorway" | "doula" | "energy" | "guide" | "herbs" | "lodging" | "meditation" | "moon-circle" | "oils" | "products" | "psychic" | "retreat" | "sound-bath" | "stones" | "studio" | "tarot" | "tea" | "yoga";

/** Pexels photo id for each picture. Photo page: https://www.pexels.com/photo/<id>/ */
export const PHOTO_ID: Record<Pic, number> = {
  "astrology": 7222091,
  "books": 7034299,
  "breathwork": 5569068,
  "cacao": 10406776,
  "candle": 6205910,
  "chakra": 5240700,
  "crystals": 6766808,
  "doorway": 3958468,
  "doula": 7794583,
  "energy": 6998270,
  "guide": 5499684,
  "herbs": 5480162,
  "lodging": 6087207,
  "meditation": 8032750,
  "moon-circle": 6015068,
  "oils": 672051,
  "products": 1573236,
  "psychic": 7182586,
  "retreat": 5384530,
  "sound-bath": 6252173,
  "stones": 5378218,
  "studio": 38470685,
  "tarot": 7181711,
  "tea": 8329246,
  "yoga": 8436684,
};

export const PIC_ALT: Record<Pic, string> = {
  "astrology": "An astrologer talking a young woman through her birth chart in a bright living room",
  "books": "A stack of books, a cup of tea and a lit candle between two armchairs",
  "breathwork": "A woman with locs, eyes closed and face tilted to the warm sun, breathing slowly",
  "cacao": "A cup of hot cacao beside a lit candle and dried flowers on a woven mat",
  "candle": "Lit candles and bundles of dried sage on a woven tray among plants",
  "chakra": "A woman resting under a soft blanket while a practitioner holds hands near her head",
  "crystals": "A woman holding a clear quartz point out toward the camera",
  "doorway": "Two women talking warmly in a sunny living room with a pink sofa",
  "doula": "A pregnant woman being comforted by a friend on a bright sofa",
  "energy": "A practitioner's hands resting over a woman lying on a mat during an energy session",
  "guide": "A smiling woman in a coral dress and headwrap relaxing on a pink sofa",
  "herbs": "Dried lavender, rose petals and calendula spread across a wooden table",
  "lodging": "A cozy wooden attic bed piled with blankets, with a big window onto a snowy forest",
  "meditation": "A young woman meditating cross-legged in a warm, plant-filled living room",
  "moon-circle": "Three women in white holding hands in a circle of tea lights on a wooden floor",
  "oils": "Small glass bottles of oil with a green sprig and pink and purple daisies",
  "products": "Rose quartz, clear quartz and amethyst points on wood with pink flowers behind",
  "psychic": "A palm reading over tarot cards on a red velvet cloth",
  "retreat": "Friends meditating together on mats in a sunny park",
  "sound-bath": "People lying back to rest during a sound bath with gongs and singing bowls",
  "stones": "Smooth warm stones along a woman's back with white orchids during a massage",
  "studio": "A quiet studio with mats and folded blankets in soft light through sheer curtains",
  "tarot": "Hands laying out colorful tarot cards on red velvet beside a rose quartz sphere",
  "tea": "A glass teapot and cups of herbal tea with bowls of dried flowers and honey",
  "yoga": "Women of different ages and backgrounds stretching together in a bright yoga class",
};

const px = (id: number, w: number) =>
  `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&fit=crop&w=${w}&h=${Math.round((w * 3) / 4)}`;

/**
 * Dec 17: photos come through the site's own image service (Next.js on Vercel), which
 * fetches each Pexels photo once, caches it and sends a small modern file from our own
 * address. Browsers that block or stall on other sites' images still get the photo.
 * Widths must be ones Next allows (384, 640, 828, 1200).
 */
const viaSite = (id: number, w: number) => `/_next/image?url=${encodeURIComponent(px(id, 1200))}&w=${w}&q=75`;

/** The photo, cropped to 4:3. */
export function picSrc(p: Pic) {
  return viaSite(PHOTO_ID[p], 828);
}

export function picSrcSet(p: Pic) {
  return [384, 640, 828, 1200].map((w) => `${viaSite(PHOTO_ID[p], w)} ${w}w`).join(", ");
}

/** The same photo straight from Pexels, tried if the site's image service fails. */
export function picDirect(p: Pic) {
  return px(PHOTO_ID[p], 800);
}

/** The original illustration, used if the photo can't load. */
export function artSrc(p: Pic) {
  return `/img/art/${p}.svg`;
}

// Keyword slugs (lib/keywords.ts) to pictures
const BY_SLUG: Record<string, Pic> = {
  "sound-bath": "sound-bath", "sound-healing": "sound-bath", reiki: "energy", "energy-healing": "energy",
  "crystal-healing": "crystals", "chakra-balancing": "chakra", "tarot-reading": "tarot", "astrology-reading": "astrology",
  "psychic-reading": "psychic", mediumship: "psychic", "akashic-records": "books", "past-life-regression": "psychic",
  "spiritual-coaching": "doorway", breathwork: "breathwork", meditation: "meditation", yoga: "yoga", "kundalini-yoga": "yoga",
  qigong: "yoga", massage: "stones", reflexology: "stones", acupuncture: "stones", "craniosacral-therapy": "stones",
  cupping: "stones", herbalist: "herbs", ayurveda: "tea", aromatherapy: "oils", "holistic-nutrition": "tea", doula: "doula",
  "moon-circle": "moon-circle", "womens-circle": "moon-circle", "cacao-ceremony": "cacao", "wellness-retreat": "retreat",
  "meditation-retreat": "retreat", "yoga-retreat": "retreat", "womens-retreat": "retreat", "day-retreat": "retreat",
  "retreat-center": "lodging", "wellness-stay": "lodging", "wellness-resort": "lodging", "eco-lodge": "lodging",
  "crystals-and-stones": "crystals", "tarot-decks": "tarot", candles: "candle", incense: "herbs", "singing-bowl": "sound-bath",
  "herbal-tea": "tea", journals: "books", "meditation-cushion": "meditation",
  "crystal-shop": "crystals", "metaphysical-shop": "books", "herb-shop": "herbs",
};

// Words in a name or line to pictures, most specific first
const BY_WORD: [RegExp, Pic][] = [
  [/lodg|cabin|\binn\b|b&b|bed and breakfast|stay|hotel|glamp|cottage|overnight/i, "lodging"],
  [/retreat|sauna|plunge|lakeside|weekend silence/i, "retreat"],
  [/sound|gong|singing bowl|bowl/i, "sound-bath"],
  [/tarot|deck|card reading/i, "tarot"],
  [/astrolog|birth chart|zodiac|horoscope/i, "astrology"],
  [/psychic|medium|intuitive|past life|crystal ball/i, "psychic"],
  [/cacao|chocolate/i, "cacao"],
  [/book|journal|library/i, "books"],
  [/breath/i, "breathwork"],
  [/intention|manifest/i, "candle"],
  [/moon|women'?s circle|circle|ceremony/i, "moon-circle"],
  [/candle/i, "candle"],
  [/\btea\b|teas|blend/i, "tea"],
  [/\boils?\b|aroma|diffuser|roll-on/i, "oils"],
  [/crystal|quartz|amethyst|selenite|palm stone|gem/i, "crystals"],
  [/herb|apothecary|botanic|lavender|sachet|palo santo|\bsage\b|smudge|incense/i, "herbs"],
  [/reiki|energy|healing touch/i, "energy"],
  [/chakra/i, "chakra"],
  [/meditat|cushion|zafu|nidra|\bsits?\b|mindful/i, "meditation"],
  [/yoga|qigong|tai chi|flow|movement/i, "yoga"],
  [/massage|reflexolog|acupunct|craniosacral|cupping|\bspa\b|bodywork|eye pillow/i, "stones"],
  [/doula|birth|postpartum/i, "doula"],
  [/coach|counsel/i, "doorway"],
  [/shop|store|gift|product|bundle/i, "products"],
  [/guide|playbook|how to/i, "guide"],
  [/studio|profile/i, "studio"],
];

const BY_GROUP: Record<string, Pic> = {
  "Energy and sound": "sound-bath", "Spiritual and intuitive": "tarot", "Movement and mindfulness": "yoga",
  "Body therapies": "stones", "Holistic health": "herbs", "Circles and ceremony": "moon-circle", Shops: "crystals",
  Retreats: "retreat", Lodging: "lodging", Products: "products",
};

/** Best picture for any mix of slugs, names, lines or group names. First hit wins. */
export function picFor(...hints: (string | undefined | null)[]): Pic {
  const hs = hints.filter((h): h is string => !!h && h.trim().length > 0);
  // Hints go most specific first. The first hint wins when it is a keyword slug (an event's
  // keyword); otherwise words in the names decide, and keyword slugs or groups are the fallback.
  const slugOf = (h: string) => h.toLowerCase().trim().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
  if (hs[0] && BY_SLUG[slugOf(hs[0])]) return BY_SLUG[slugOf(hs[0])];
  for (const h of hs) for (const [re, p] of BY_WORD) if (re.test(h)) return p;
  for (const h of hs) if (BY_SLUG[slugOf(h)]) return BY_SLUG[slugOf(h)];
  for (const h of hs) if (BY_GROUP[h]) return BY_GROUP[h];
  return "products";
}

/** A photo for each collection tile, picked so the home page doesn't repeat the event photos. */
export const COLLECTION_PIC: Record<string, Pic> = {
  "cant-sleep": "tea", "never-tried": "guide", "worth-the-drive": "lodging",
  "moon-things": "candle", "a-gift": "products", "breathe-out": "sound-bath",
};
