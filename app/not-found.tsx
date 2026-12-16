import Link from "next/link";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";

export default function NotFound() {
  return (
    <>
      <SiteHeader />
      <main id="main" className="wrap section" style={{ textAlign: "center" }}>
        <p className="eb">Page not found</p>
        <h1 className="h2" style={{ marginTop: 12 }}>This path wandered off.</h1>
        <p className="lede" style={{ marginInline: "auto" }}>Try a search, or head back home.</p>
        <div className="row" style={{ justifyContent: "center", marginTop: 24 }}>
          <Link href="/search" className="btn btn-p">Search</Link>
          <Link href="/" className="btn btn-s">Home</Link>
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
