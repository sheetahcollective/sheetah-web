import Link from "next/link";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { GlyphIcon } from "@/components/Art";

export default function NotFound() {
  return (
    <>
      <SiteHeader />
      <main id="main" className="wrap">
        <div className="empty">
          <GlyphIcon g="eye" className="glyph" />
          <p className="eb">Page not found</p>
          <h1 className="h2">
            This path <em>wandered off.</em>
          </h1>
          <p className="lede" style={{ margin: 0 }}>I looked, and there&apos;s nothing here. Try a search, or have a wander from the start.</p>
          <div className="row" style={{ justifyContent: "center" }}>
            <Link href="/search" className="btn btn-p">Search</Link>
            <Link href="/" className="btn btn-t">Have a wander</Link>
          </div>
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
