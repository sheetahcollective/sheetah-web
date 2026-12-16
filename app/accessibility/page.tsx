import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";

export const metadata: Metadata = pageMeta({
  title: "Accessibility",
  description: "How Sheetah works with screen readers, keyboards and zoom, and how to tell us when something gets in your way.",
  path: "/accessibility",
});

export default function Page() {
  return (
    <>
      <SiteHeader />
      <main id="main" className="wrap section-tight" style={{ maxWidth: 760 }}>
        <h1 className="h2">Accessibility</h1>
        <p className="lede">Sheetah is built to work with screen readers, keyboards and zoom, and to meet WCAG 2.2 AA. If something gets in your way, tell us and we will fix it.</p>
        <p className="notice" style={{ marginTop: 24 }}>Placeholder: this page needs its real text before launch.</p>
      </main>
      <SiteFooter />
    </>
  );
}
