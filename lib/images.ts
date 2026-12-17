// Stand-in pictures (Dec 17): Mary asked for real images everywhere instead of blank boxes.
// Each is an original celestial illustration in the App Designs palette, made by
// scripts/make-art.py (no stock, no people, no logos). Swap any file in public/img/art/
// for a real photo later; the names stay the same.

export type Pic =
  | "astrology" | "books" | "breathwork" | "cacao" | "candle" | "chakra" | "crystals" | "doorway" | "doula"
  | "energy" | "guide" | "herbs" | "lodging" | "meditation" | "moon-circle" | "oils" | "products" | "psychic"
  | "retreat" | "sound-bath" | "stones" | "studio" | "tarot" | "tea" | "yoga";

export const PIC_ALT: Record<Pic, string> = {
  astrology: "Illustration of a golden zodiac wheel with a sun at its center, in a starry purple sky",
  books: "Illustration of a stack of books under a crescent moon, with a lit candle",
  breathwork: "Illustration of soft breath-like waves and a white feather on a lilac sky",
  cacao: "Illustration of a steaming cup of cacao with a heart in the steam, rose petals and a candle",
  candle: "Illustration of a pink jar candle with lavender and a fern",
  chakra: "Illustration of seven glowing chakra points in a line under the stars",
  crystals: "Illustration of a cluster of amethyst and rose quartz crystals at dusk",
  doorway: "Illustration of an arched doorway opening onto a starry night",
  doula: "Illustration of a soft pink crescent moon cradling a star",
  energy: "Illustration of a glowing orb of light with two small crystals",
  guide: "Illustration of an open book with a constellation drawn on its page",
  herbs: "Illustration of apothecary jars of dried herbs and flowers on a shelf",
  lodging: "Illustration of a cabin with warm lit windows among pines under a crescent moon",
  meditation: "Illustration of a lotus on a still lake under a full moon",
  "moon-circle": "Illustration of a ring of candles on the ground under a full moon",
  oils: "Illustration of amber essential oil bottles with mist and lavender",
  products: "Illustration of a candle, a crystal and a gift box on a tray",
  psychic: "Illustration of a crystal ball on a golden stand in a starry room",
  retreat: "Illustration of a small sauna hut on a lake with pines under the moon",
  "sound-bath": "Illustration of a brass singing bowl with sound rings under a crescent moon",
  stones: "Illustration of smooth stacked stones between two candles",
  studio: "Illustration of a calm studio with a round window, plants and a floor cushion",
  tarot: "Illustration of three tarot cards showing a moon, a star and a sun",
  tea: "Illustration of a cup of herbal tea with steam rising under a crescent moon",
  yoga: "Illustration of a lotus in front of a golden sun rising over hills",
};

export function picSrc(p: Pic) {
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
