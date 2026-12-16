import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";

export const metadata: Metadata = pageMeta({
  title: "Privacy",
  description: "How Sheetah collects, uses and protects your information.",
  path: "/privacy",
});

export default function Page() {
  return (
    <>
      <SiteHeader />
      <main id="main" className="wrap section-tight" style={{ maxWidth: 760 }}>
        <h1 className="h2">Privacy</h1>
        <p className="lede">How Sheetah collects, uses and protects your information. The full policy will be published here before launch.</p>
        <p className="notice" style={{ marginTop: 24 }}>Placeholder: this page needs its real text before launch.</p>
      </main>
      <SiteFooter />
    </>
  );
}
