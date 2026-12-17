import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta({
  title: "Terms",
  description: "The terms for using Sheetah as a member or a partner.",
  path: "/terms",
});
import { LegalPage } from "@/components/LegalPage";

export default function Page() {
  return (
    <LegalPage
      eyebrow="The important bit, first"
      title="The deal"
      em="between us."
      lede={<>The terms for using Sheetah as a member or a partner. The full terms will be published here before launch.</>}
      rows={["What I am, and what I’m not", "Medical, divinatory and licensed work", "After I introduce you", "What I’m not responsible for"]}
    />
  );
}
