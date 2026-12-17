// The closed list of woobeing keywords that search accepts (decided Dec 16:
// search runs only on a set list, so results stay on topic).
// Edit this list to add or remove keywords. `aliases` are other words people
// type that should land on the same keyword.

export type Keyword = {
  slug: string;
  label: string;
  group: KeywordGroup;
  aliases?: string[];
};

export type KeywordGroup =
  | "Energy and sound"
  | "Spiritual and intuitive"
  | "Movement and mindfulness"
  | "Body therapies"
  | "Holistic health"
  | "Circles and ceremony"
  | "Retreats"
  | "Lodging"
  | "Shops"
  | "Products";

export const KEYWORDS: Keyword[] = [
  { slug: "sound-bath", label: "Sound bath", group: "Energy and sound", aliases: ["sound baths", "gong bath", "singing bowls"] },
  { slug: "sound-healing", label: "Sound healing", group: "Energy and sound", aliases: ["sound therapy", "vibrational healing"] },
  { slug: "reiki", label: "Reiki", group: "Energy and sound", aliases: ["reiki healing", "reiki master"] },
  { slug: "energy-healing", label: "Energy healing", group: "Energy and sound", aliases: ["energy work", "energy worker"] },
  { slug: "crystal-healing", label: "Crystal healing", group: "Energy and sound", aliases: ["crystal therapy"] },
  { slug: "chakra-balancing", label: "Chakra balancing", group: "Energy and sound", aliases: ["chakras", "chakra healing"] },

  { slug: "tarot-reading", label: "Tarot reading", group: "Spiritual and intuitive", aliases: ["tarot", "tarot reader", "tarot card reading"] },
  { slug: "astrology-reading", label: "Astrology reading", group: "Spiritual and intuitive", aliases: ["astrology", "astrologer", "birth chart"] },
  { slug: "psychic-reading", label: "Psychic reading", group: "Spiritual and intuitive", aliases: ["psychic", "intuitive reading"] },
  { slug: "mediumship", label: "Mediumship", group: "Spiritual and intuitive", aliases: ["medium", "spiritual medium"] },
  { slug: "akashic-records", label: "Akashic records", group: "Spiritual and intuitive", aliases: ["akashic reading"] },
  { slug: "past-life-regression", label: "Past life regression", group: "Spiritual and intuitive", aliases: ["past life"] },
  { slug: "spiritual-coaching", label: "Spiritual coaching", group: "Spiritual and intuitive", aliases: ["spiritual coach", "spiritual counseling"] },

  { slug: "breathwork", label: "Breathwork", group: "Movement and mindfulness", aliases: ["breath work", "breathing"] },
  { slug: "meditation", label: "Meditation", group: "Movement and mindfulness", aliases: ["meditation class", "guided meditation"] },
  { slug: "yoga", label: "Yoga", group: "Movement and mindfulness", aliases: ["yoga class", "yoga studio"] },
  { slug: "kundalini-yoga", label: "Kundalini yoga", group: "Movement and mindfulness", aliases: ["kundalini"] },
  { slug: "qigong", label: "Qigong", group: "Movement and mindfulness", aliases: ["qi gong", "tai chi"] },

  { slug: "massage", label: "Massage", group: "Body therapies", aliases: ["massage therapy", "massage therapist"] },
  { slug: "reflexology", label: "Reflexology", group: "Body therapies" },
  { slug: "acupuncture", label: "Acupuncture", group: "Body therapies", aliases: ["acupuncturist"] },
  { slug: "craniosacral-therapy", label: "Craniosacral therapy", group: "Body therapies", aliases: ["craniosacral"] },
  { slug: "cupping", label: "Cupping", group: "Body therapies", aliases: ["cupping therapy"] },

  { slug: "herbalist", label: "Herbalist", group: "Holistic health", aliases: ["herbalism", "herbs", "herbal medicine"] },
  { slug: "ayurveda", label: "Ayurveda", group: "Holistic health", aliases: ["ayurvedic"] },
  { slug: "aromatherapy", label: "Aromatherapy", group: "Holistic health", aliases: ["essential oils"] },
  { slug: "holistic-nutrition", label: "Holistic nutrition", group: "Holistic health", aliases: ["holistic nutritionist"] },
  { slug: "doula", label: "Doula", group: "Holistic health", aliases: ["birth doula", "postpartum doula"] },

  { slug: "moon-circle", label: "Moon circle", group: "Circles and ceremony", aliases: ["moon circles", "new moon", "full moon"] },
  { slug: "womens-circle", label: "Women's circle", group: "Circles and ceremony", aliases: ["womens circle", "women circle", "sister circle"] },
  { slug: "cacao-ceremony", label: "Cacao ceremony", group: "Circles and ceremony", aliases: ["cacao"] },

  // Dec 17, 2026 (Mary): "be sure to add lodging, retreats, and products"
  { slug: "wellness-retreat", label: "Wellness retreat", group: "Retreats", aliases: ["retreat", "retreats", "spiritual retreat", "wellness retreats"] },
  { slug: "meditation-retreat", label: "Meditation retreat", group: "Retreats", aliases: ["silent retreat", "meditation retreats", "mindfulness retreat"] },
  { slug: "yoga-retreat", label: "Yoga retreat", group: "Retreats", aliases: ["yoga retreats", "yoga weekend"] },
  { slug: "womens-retreat", label: "Women's retreat", group: "Retreats", aliases: ["womens retreat", "women retreat", "girls retreat"] },
  { slug: "day-retreat", label: "Day retreat", group: "Retreats", aliases: ["one day retreat", "mini retreat", "online retreat", "virtual retreat"] },

  { slug: "retreat-center", label: "Retreat center", group: "Lodging", aliases: ["retreat centre", "retreat house", "retreat centers"] },
  { slug: "wellness-stay", label: "Wellness stay", group: "Lodging", aliases: ["lodging", "place to stay", "overnight stay", "getaway", "wellness getaway", "wellness lodging"] },
  { slug: "wellness-resort", label: "Wellness resort", group: "Lodging", aliases: ["spa resort", "spa hotel", "wellness hotel"] },
  { slug: "eco-lodge", label: "Eco lodge", group: "Lodging", aliases: ["eco-lodge", "glamping", "cabin", "cabins", "cabin stay"] },

  { slug: "crystal-shop", label: "Crystal shop", group: "Shops", aliases: ["crystals", "crystal store"] },
  { slug: "metaphysical-shop", label: "Metaphysical shop", group: "Shops", aliases: ["metaphysical store", "spiritual shop"] },
  { slug: "herb-shop", label: "Herb shop", group: "Shops", aliases: ["apothecary"] },

  // Things to buy. These ship anywhere in the U.S. from shops Sheetah has checked.
  { slug: "crystals-and-stones", label: "Crystals and stones", group: "Products", aliases: ["healing crystals", "gemstones", "crystal set", "buy crystals", "palm stone"] },
  { slug: "tarot-decks", label: "Tarot and oracle decks", group: "Products", aliases: ["tarot deck", "tarot cards", "oracle cards", "oracle deck"] },
  { slug: "candles", label: "Candles", group: "Products", aliases: ["candle", "ritual candles", "intention candles"] },
  { slug: "incense", label: "Incense", group: "Products", aliases: ["incense sticks", "resin incense"] },
  { slug: "singing-bowl", label: "Singing bowl", group: "Products", aliases: ["crystal singing bowl", "tibetan singing bowl"] },
  { slug: "herbal-tea", label: "Herbal tea", group: "Products", aliases: ["tea", "loose leaf tea", "tea blend", "tea blends"] },
  { slug: "journals", label: "Journals", group: "Products", aliases: ["journal", "moon journal", "manifestation journal"] },
  { slug: "meditation-cushion", label: "Meditation cushion", group: "Products", aliases: ["zafu", "meditation pillow"] },
];

export const KEYWORD_GROUPS: KeywordGroup[] = [
  "Energy and sound",
  "Spiritual and intuitive",
  "Movement and mindfulness",
  "Body therapies",
  "Holistic health",
  "Circles and ceremony",
  "Retreats",
  "Lodging",
  "Shops",
  "Products",
];

export const POPULAR = ["sound-bath", "reiki", "tarot-reading", "breathwork", "moon-circle", "crystal-shop", "herbalist"];

const norm = (s: string) => s.toLowerCase().replace(/[’']/g, "").replace(/[^a-z0-9]+/g, " ").trim();

/** Finds the keyword a person typed, or null when it isn't on the list. */
export function matchKeyword(input: string | undefined | null): Keyword | null {
  if (!input) return null;
  const q = norm(input);
  if (!q) return null;
  for (const k of KEYWORDS) {
    if (norm(k.label) === q || k.slug === q.replace(/ /g, "-")) return k;
    if (k.aliases?.some((a) => norm(a) === q)) return k;
  }
  return null;
}

/** Up to `limit` keywords that look like what was typed, for suggestions. */
export function suggestKeywords(input: string, limit = 6): Keyword[] {
  const q = norm(input);
  if (!q) return KEYWORDS.filter((k) => POPULAR.includes(k.slug)).slice(0, limit);
  const words = q.split(" ");
  const scored = KEYWORDS.map((k) => {
    const hay = norm([k.label, ...(k.aliases ?? []), k.group].join(" "));
    const score = words.reduce((n, w) => (w.length > 1 && hay.includes(w) ? n + 1 : n), 0);
    return { k, score };
  }).filter((x) => x.score > 0);
  scored.sort((a, b) => b.score - a.score);
  return scored.slice(0, limit).map((x) => x.k);
}

export function keywordBySlug(slug: string): Keyword | undefined {
  return KEYWORDS.find((k) => k.slug === slug);
}
