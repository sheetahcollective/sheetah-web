import type { Metadata } from "next";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";

export const metadata: Metadata = { title: "Terms" };

export default function Page() {
  return (
    <>
      <SiteHeader />
      <main id="main" className="wrap section-tight" style={{ maxWidth: 760 }}>
        <h1 className="h2">Terms</h1>
        <p className="lede">The terms for using Sheetah as a member or a partner. The full terms will be published here before launch.</p>
        <p className="notice" style={{ marginTop: 24 }}>Placeholder: this page needs its real text before launch.</p>
      </main>
      <SiteFooter />
    </>
  );
}
