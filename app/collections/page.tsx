import type { Metadata } from "next";
import Link from "next/link";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { SampleNotice } from "@/components/SampleNotice";
import { GlyphIcon } from "@/components/Art";
import { Pic } from "@/components/Pic";
import type { Pic as PicName } from "@/lib/images";

// A photo for each collection tile (Dec 17: every list gets pictures).
const TILE_PIC: Record<string, PicName> = {
  "cant-sleep": "meditation", "never-tried": "guide", "worth-the-drive": "retreat",
  "moon-things": "moon-circle", "a-gift": "products", "breathe-out": "breathwork",
};
import { COLLECTIONS } from "@/lib/sample/collections";
import { pageMeta } from "@/lib/seo";

export const metadata: Metadata = {
  ...pageMeta({ title: "Collections", description: "Hand-built lists of Michigan practitioners, studios and shops.", path: "/collections" }),
  robots: { index: false, follow: true },
};

export default function CollectionsPage() {
  return (
    <>
      <SampleNotice>These collections and the businesses in them are samples I made up for the preview.</SampleNotice>
      <SiteHeader current="/collections" />
      <main id="main" className="wrap section-tight">
        <p className="eb">All hand-built, all mine</p>
        <h1 className="h2" style={{ marginTop: 12 }}>
          {COLLECTIONS.length} ways <em>in.</em>
        </h1>
        <p className="lede">I built every one of these myself. No algorithm sorted anything, and nobody paid to be in one.</p>
        <div className="tiles" style={{ marginTop: 32 }}>
          {COLLECTIONS.map((c) => (
            <Link key={c.slug} href={`/collections/${c.slug}`} className={`tile tile-pic ${c.tile}`}>
              <Pic pic={TILE_PIC[c.slug]} hints={[c.title]} alt="" sizes="(max-width: 700px) 100vw, 300px" />
              <span className="tile-text">
                <strong>{c.title}</strong>
                <span>{c.partners.length} partners</span>
              </span>
              <GlyphIcon g={c.glyph} size={28} className="glyph" />
            </Link>
          ))}
        </div>
        <Link href="/ask" className="ask-bar">
          <span>None of these? <em>Tell me what you need.</em></span>
          <span aria-hidden="true">→</span>
        </Link>
      </main>
      <SiteFooter />
    </>
  );
}
