// Structured data (schema.org JSON-LD) builders, so every page describes
// itself the same way to search engines and AI assistants. Render the result
// with <JsonLd data={...} />.
//
// Rules worth keeping:
// - Review and rating markup goes only on partner listings, events and
//   products, never on Sheetah itself (Google ignores self-serving reviews).
// - Ratings are shown as crystals on the site (components/CrystalRating.tsx),
//   but the data says 1 to 5. Pass the same numbers the component shows:
//   <CrystalRating value={v} count={n} /> pairs with aggregateRating({ average: v, count: n }).
// - Only mark up what the page visibly shows, and only real ratings from real
//   members. Sample data (lib/sample) never gets review markup.

import { absolute, SITE_URL } from "@/lib/site";

const ORG_REF = { "@id": `${SITE_URL}/#organization` };

export type QA = { q: string; a: string };

/** FAQPage for questions and answers that are visible on the page. */
export function faqPage(items: QA[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
  };
}

/** BreadcrumbList from [name, path] pairs, top level first. */
export function breadcrumbs(items: [string, string][]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map(([name, path], i) => ({ "@type": "ListItem", position: i + 1, name, item: absolute(path) })),
  };
}

/**
 * A WebPage whose short spoken answer is marked as "speakable" (the element
 * with class "answer"). Google uses speakable only for news today, so this is
 * cheap groundwork rather than a sure win.
 */
export function speakablePage({ path, name, description, updated, reviewedBy }: { path: string; name: string; description: string; updated?: string; reviewedBy?: { name: string; url?: string } }) {
  return {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "@id": absolute(path),
    url: absolute(path),
    name,
    description,
    isPartOf: { "@id": `${SITE_URL}/#website` },
    publisher: ORG_REF,
    dateModified: updated,
    lastReviewed: reviewedBy ? updated : undefined,
    reviewedBy: reviewedBy ? { "@type": "Person", name: reviewedBy.name, url: reviewedBy.url } : undefined,
    speakable: { "@type": "SpeakableSpecification", cssSelector: [".answer"] },
  };
}

/** A crystal rating summary: average 1 to 5 and how many ratings. */
export type CrystalRating = { average: number; count: number };

/** AggregateRating for a partner, event or product. Never for Sheetah itself. */
export function aggregateRating(r: CrystalRating | undefined) {
  if (!r || r.count < 1) return undefined;
  return { "@type": "AggregateRating", ratingValue: Math.round(r.average * 10) / 10, bestRating: 5, worstRating: 1, ratingCount: r.count };
}

/** One member review, as shown on the page. */
export type ReviewInput = { author: string; crystals: number; body?: string; date?: string };

export function reviews(list: ReviewInput[] | undefined) {
  if (!list?.length) return undefined;
  return list.map((r) => ({
    "@type": "Review",
    author: { "@type": "Person", name: r.author },
    reviewRating: { "@type": "Rating", ratingValue: r.crystals, bestRating: 5, worstRating: 1 },
    reviewBody: r.body,
    datePublished: r.date,
    publisher: ORG_REF,
  }));
}

/**
 * The closest schema.org type for a directory category. schema.org has no
 * type for reiki, tarot or yoga studios, so those stay LocalBusiness.
 */
export function businessType(category: string) {
  const c = category.toLowerCase();
  if (c.includes("massage") || c.includes("spa")) return "HealthAndBeautyBusiness";
  if (c.includes("shop") || c.includes("store")) return "Store";
  return "LocalBusiness";
}

/** Extra details a claimed or featured partner can add. All optional. */
export type PartnerDetails = {
  website?: string;
  /** The partner's own profiles: Google, Apple Maps, Yelp, Instagram and so on. */
  profiles?: string[];
  image?: string;
  street?: string;
  postalCode?: string;
  geo?: { lat: number; lng: number };
  /** schema.org opening hours, such as "Mo-Fr 10:00-18:00". */
  hours?: string[];
  priceRange?: string;
  rating?: CrystalRating;
  reviews?: ReviewInput[];
};

/** LocalBusiness for a Michigan listing, richer when the partner has added details. */
export function localBusiness(l: { id: string; name: string; city: string; phone: string; category: string }, extra: PartnerDetails = {}) {
  const url = absolute(`/listings/${l.id}`);
  return {
    "@context": "https://schema.org",
    "@type": businessType(l.category),
    "@id": url,
    name: l.name,
    url: extra.website || url,
    mainEntityOfPage: url,
    telephone: l.phone || undefined,
    image: extra.image,
    priceRange: extra.priceRange,
    openingHours: extra.hours,
    sameAs: extra.profiles?.length ? extra.profiles : undefined,
    address: {
      "@type": "PostalAddress",
      streetAddress: extra.street,
      addressLocality: l.city || undefined,
      addressRegion: "MI",
      postalCode: extra.postalCode,
      addressCountry: "US",
    },
    geo: extra.geo ? { "@type": "GeoCoordinates", latitude: extra.geo.lat, longitude: extra.geo.lng } : undefined,
    description: l.category,
    aggregateRating: aggregateRating(extra.rating),
    review: reviews(extra.reviews),
  };
}

/** An event, for when events go on the site. */
export function eventSchema(e: {
  name: string;
  path: string;
  start: string;
  end?: string;
  description?: string;
  image?: string;
  online?: boolean;
  venue?: { name: string; city: string; region: string; street?: string };
  organizer?: { name: string; url?: string };
  price?: number;
  currency?: string;
  ticketUrl?: string;
  soldOut?: boolean;
  rating?: CrystalRating;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "Event",
    name: e.name,
    url: absolute(e.path),
    startDate: e.start,
    endDate: e.end,
    description: e.description,
    image: e.image,
    eventStatus: "https://schema.org/EventScheduled",
    eventAttendanceMode: e.online ? "https://schema.org/OnlineEventAttendanceMode" : "https://schema.org/OfflineEventAttendanceMode",
    location: e.online
      ? { "@type": "VirtualLocation", url: e.ticketUrl || absolute(e.path) }
      : e.venue && {
          "@type": "Place",
          name: e.venue.name,
          address: { "@type": "PostalAddress", streetAddress: e.venue.street, addressLocality: e.venue.city, addressRegion: e.venue.region, addressCountry: "US" },
        },
    organizer: e.organizer && { "@type": "Organization", name: e.organizer.name, url: e.organizer.url },
    offers:
      e.price !== undefined
        ? {
            "@type": "Offer",
            price: e.price,
            priceCurrency: e.currency || "USD",
            url: e.ticketUrl || absolute(e.path),
            availability: e.soldOut ? "https://schema.org/SoldOut" : "https://schema.org/InStock",
          }
        : undefined,
    aggregateRating: aggregateRating(e.rating),
  };
}

/** A product, for when products go on the site. */
export function productSchema(p: {
  name: string;
  path: string;
  description?: string;
  image?: string;
  brand?: string;
  sku?: string;
  price: number;
  currency?: string;
  inStock?: boolean;
  rating?: CrystalRating;
  reviews?: ReviewInput[];
}) {
  return {
    "@context": "https://schema.org",
    "@type": "Product",
    name: p.name,
    url: absolute(p.path),
    description: p.description,
    image: p.image,
    sku: p.sku,
    brand: p.brand ? { "@type": "Brand", name: p.brand } : undefined,
    offers: {
      "@type": "Offer",
      price: p.price,
      priceCurrency: p.currency || "USD",
      url: absolute(p.path),
      availability: p.inStock === false ? "https://schema.org/OutOfStock" : "https://schema.org/InStock",
    },
    aggregateRating: aggregateRating(p.rating),
    review: reviews(p.reviews),
  };
}
