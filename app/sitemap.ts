import type { MetadataRoute } from "next";
import { absolute } from "@/lib/site";
import { LISTINGS } from "@/lib/listings";
import { POSTS } from "@/lib/blog";

// Every public page. Dashboards and preview forms are left out on purpose.
export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ["/", "/search", "/listings", "/ask", "/partners", "/blog", "/privacy", "/terms", "/accessibility"];
  return [
    ...pages.map((p) => ({ url: absolute(p), changeFrequency: "weekly" as const, priority: p === "/" ? 1 : 0.7 })),
    ...POSTS.map((p) => ({ url: absolute(`/blog/${p.slug}`), lastModified: p.updated ?? p.date, changeFrequency: "monthly" as const, priority: 0.6 })),
    ...LISTINGS.map((l) => ({ url: absolute(`/listings/${l.id}`), changeFrequency: "monthly" as const, priority: 0.4 })),
  ];
}
