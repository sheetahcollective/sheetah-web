import type { Metadata } from "next";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { SampleNotice } from "@/components/SampleNotice";
import { SavedLists } from "./SavedLists";
import { pageMeta } from "@/lib/seo";

export const metadata: Metadata = {
  ...pageMeta({ title: "Saved", description: "What you've kept for later, and where you've been.", path: "/saved" }),
  robots: { index: false, follow: false },
};

export default function SavedPage() {
  return (
    <>
      <SampleNotice>Preview of a member&apos;s Saved list. The places, match rates and visits here are samples I made up.</SampleNotice>
      <SiteHeader />
      <main id="main" className="wrap section-tight" style={{ maxWidth: 820 }}>
        <SavedLists />
      </main>
      <SiteFooter />
    </>
  );
}
