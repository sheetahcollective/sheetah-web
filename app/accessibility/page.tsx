import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta({
  title: "Accessibility",
  description: "How Sheetah works with screen readers, keyboards and zoom, and how to tell us when something gets in your way.",
  path: "/accessibility",
});
import { LegalPage } from "@/components/LegalPage";

export default function Page() {
  return (
    <LegalPage
      eyebrow="Getting in, everywhere"
      title="How I’m doing"
      em="on access."
      lede={<>Sheetah is built to work with screen readers, keyboards and zoom, and to meet WCAG 2.2 AA. If something gets in your way, tell us and we will fix it.</>}
      rows={["What I’m aiming for", "What works", "What doesn’t work yet", "How to tell me"]}
    />
  );
}
