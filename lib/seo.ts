import type { Metadata } from "next";
import { SITE_NAME } from "@/lib/site";

// The share picture made by app/opengraph-image.tsx.
const SHARE_IMAGE = { url: "/opengraph-image", width: 1200, height: 630, alt: "Sheetah: every bit of woo nearby, in one search" };

/** Title, description, canonical address and share-card tags for a public page. */
export function pageMeta({ title, description, path, type = "website" }: { title: string; description: string; path: string; type?: "website" | "article" }): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: { type, siteName: SITE_NAME, locale: "en_US", url: path, title: `${title} · ${SITE_NAME}`, description, images: [SHARE_IMAGE] },
    twitter: { card: "summary_large_image", title: `${title} · ${SITE_NAME}`, description, images: [SHARE_IMAGE.url] },
  };
}
