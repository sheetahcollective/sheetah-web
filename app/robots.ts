import type { MetadataRoute } from "next";
import { LAUNCHED, SITE_URL } from "@/lib/site";

// Until launch, ask every crawler to stay out. After launch, allow the public
// pages and keep the dashboards and preview forms out of search.
export default function robots(): MetadataRoute.Robots {
  if (!LAUNCHED) return { rules: { userAgent: "*", disallow: "/" } };
  return {
    rules: { userAgent: "*", allow: "/", disallow: ["/member", "/partner/", "/partners/claim"] },
    sitemap: `${SITE_URL}/sitemap.xml`,
    host: SITE_URL,
  };
}
