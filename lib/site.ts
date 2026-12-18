// Site-wide settings used for SEO: canonical address, launch switch and the
// organization details that go into structured data.

/**
 * The public address, used for canonical links, the sitemap and share cards.
 * NEXT_PUBLIC_SITE_URL wins if set; on Vercel the project's main address is
 * used; otherwise sheetahcollective.com.
 */
export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL ||
  (process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : "https://sheetahcollective.com")
).replace(/\/$/, "");

/**
 * Until launch, search engines are asked not to index or crawl the site.
 * Set NEXT_PUBLIC_LAUNCHED=true on the live site (and only there).
 */
export const LAUNCHED = process.env.NEXT_PUBLIC_LAUNCHED === "true";

export const SITE_NAME = "Sheetah";
export const SITE_DESCRIPTION =
  "Search sound baths, reiki, tarot, breathwork, moon circles and the people who offer them, anywhere in the U.S. Free for everyone.";

/**
 * Brand facts: the one place Sheetah's name, description and profile links
 * live. Every page, the structured data and /llms.txt read from here, and the
 * same words go on every outside profile (ChatGPT, Apple, social), because
 * search engines and AI assistants trust a name described the same way
 * everywhere.
 */
export const BRAND = {
  name: "Sheetah",
  legalName: "Sheetah Collective",
  oneLine: "Free woobeing search for the U.S.: sound baths, reiki, tarot, breathwork, moon circles and the people who offer them.",
  description:
    "Sheetah is a free search for woobeing anywhere in the U.S. Find sound baths, reiki, tarot, breathwork, moon circles, retreats, places to stay, crystal shops and things to buy, and the people who offer them. Featured businesses and Ask Sheetah matching start in Michigan.",
  slogan: "Crystals, cortisol, and everything in between.",
  /**
   * Social and outside profiles. Add each full address once it's final
   * (Instagram, TikTok, Facebook, ChatGPT Business Hub profile, later Wikidata).
   */
  profiles: [] as string[],
};

export const ORGANIZATION = {
  "@context": "https://schema.org",
  "@type": "Organization",
  "@id": `${SITE_URL}/#organization`,
  name: BRAND.legalName,
  alternateName: BRAND.name,
  url: SITE_URL,
  logo: `${SITE_URL}/brand/eye.png`,
  description: BRAND.description,
  slogan: BRAND.slogan,
  areaServed: { "@type": "Country", name: "United States" },
  knowsAbout: [
    "Sound baths",
    "Sound healing",
    "Reiki",
    "Crystals",
    "Tarot",
    "Astrology",
    "Breathwork",
    "Meditation",
    "Moon circles",
    "Herbalism",
  ],
  // Filled from BRAND.profiles.
  sameAs: BRAND.profiles,
};

export const WEBSITE = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": `${SITE_URL}/#website`,
  name: SITE_NAME,
  url: SITE_URL,
  publisher: { "@id": `${SITE_URL}/#organization` },
  potentialAction: {
    "@type": "SearchAction",
    target: { "@type": "EntryPoint", urlTemplate: `${SITE_URL}/search?q={search_term_string}` },
    "query-input": "required name=search_term_string",
  },
};

export function absolute(path: string) {
  return `${SITE_URL}${path.startsWith("/") ? path : `/${path}`}`;
}
