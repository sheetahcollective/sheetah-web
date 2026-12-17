import type { Metadata } from "next";
import { Suspense } from "react";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { SampleNotice } from "@/components/SampleNotice";
import { ReviewFlow } from "./ReviewFlow";
import { pageMeta } from "@/lib/seo";

export const metadata: Metadata = {
  ...pageMeta({ title: "How was it?", description: "Rate a visit in crystals.", path: "/saved/review" }),
  robots: { index: false, follow: false },
};

export default function ReviewPage() {
  return (
    <>
      <SampleNotice>Preview of the review screen. Nothing you rate or write here is posted or saved.</SampleNotice>
      <SiteHeader />
      <main id="main" className="wrap section-tight" style={{ maxWidth: 640 }}>
        <Suspense>
          <ReviewFlow />
        </Suspense>
      </main>
      <SiteFooter />
    </>
  );
}
