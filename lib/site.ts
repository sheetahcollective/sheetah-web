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

export const ORGANIZATION = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "Sheetah Collective",
  alternateName: "Sheetah",
  url: SITE_URL,
  logo: `${SITE_URL}/brand/eye.png`,
  description: SITE_DESCRIPTION,
  // Add social profile addresses here once they're final.
  sameAs: [] as string[],
};

export const WEBSITE = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: SITE_NAME,
  url: SITE_URL,
  potentialAction: {
    "@type": "SearchAction",
    target: { "@type": "EntryPoint", urlTemplate: `${SITE_URL}/search?q={search_term_string}` },
    "query-input": "required name=search_term_string",
  },
};

export function absolute(path: string) {
  return `${SITE_URL}${path.startsWith("/") ? path : `/${path}`}`;
}
