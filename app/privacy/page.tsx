import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta({
  title: "Privacy",
  description: "How Sheetah collects, uses and protects your information.",
  path: "/privacy",
});
import { LegalPage } from "@/components/LegalPage";

export default function Page() {
  return (
    <LegalPage
      eyebrow="One page, plain"
      title="What I know,"
      em="and what I don’t."
      lede={<>How Sheetah collects, uses and protects your information. The full policy will be published here before launch.</>}
      rows={["What I keep", "What partners see", "What I never keep", "Getting it back", "Getting rid of it"]}
    />
  );
}
