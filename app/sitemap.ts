import type { MetadataRoute } from "next";
import { absolute } from "@/lib/site";
import { LISTINGS } from "@/lib/listings";
import { POSTS } from "@/lib/blog";
import { publishedPages, TOPICS } from "@/lib/library";
import { GLOSSARY_REVIEWED } from "@/lib/glossary";
import { EVENTS } from "@/lib/events";

// Every public page. Dashboards, preview forms and library drafts that Mary
// hasn't approved yet are left out on purpose.
export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ["/", "/search", "/listings", "/events", "/events/archive", "/ask", "/partners", "/blog", "/privacy", "/terms", "/accessibility"];
  if (TOPICS.some((t) => t.reviewed)) pages.push("/library");
  if (GLOSSARY_REVIEWED) pages.push("/glossary");
  return [
    ...pages.map((p) => ({ url: absolute(p), changeFrequency: "weekly" as const, priority: p === "/" ? 1 : 0.7 })),
    ...POSTS.map((p) => ({ url: absolute(`/blog/${p.slug}`), lastModified: p.updated ?? p.date, changeFrequency: "monthly" as const, priority: 0.6 })),
    ...publishedPages().map((p) => ({ url: absolute(p.path), lastModified: p.updated, changeFrequency: "monthly" as const, priority: 0.7 })),
    ...LISTINGS.map((l) => ({ url: absolute(`/listings/${l.id}`), changeFrequency: "monthly" as const, priority: 0.4 })),
    // Real events only; made-up preview events stay out.
    ...EVENTS.filter((e) => !e.sample).map((e) => ({ url: absolute(`/events/${e.id}`), lastModified: e.lastSeen, changeFrequency: "weekly" as const, priority: 0.5 })),
  ];
}
