import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";
import Image from "next/image";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { AskSheetah } from "./AskSheetah";
import { Faq } from "@/components/Faq";
import { ASK_FAQ } from "@/lib/faqs";

export const metadata: Metadata = pageMeta({
  title: "Ask Sheetah",
  description: "Tell Sheetah how you feel and when you are free, and get matched with a practitioner, class or circle near you.",
  path: "/ask",
});

export default function AskPage() {
  return (
    <>
      <SiteHeader current="/ask" />
      <main id="main" className="dark">
        <div className="wrap section grid" style={{ gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 340px), 1fr))", gap: 56, alignItems: "start" }}>
          <figure style={{ margin: 0, position: "sticky", top: 24 }}>
            <Image
              src="/brand/sheetah.jpg"
              alt="Sheetah, a cheetah in a jewelled turban, looking straight at you"
              width={620}
              height={930}
              priority
              style={{ width: "100%", height: "auto", maxHeight: 620, objectFit: "cover", objectPosition: "top" }}
            />
          </figure>
          <div style={{ minWidth: 0 }}>
            <p className="eb" style={{ marginBottom: 16 }}>Ask Sheetah · free, always · starting in Michigan</p>
            <h1 className="h2">
              Alright, babe. <em>What do you need?</em>
            </h1>
            <p className="lede" style={{ marginBottom: 40 }}>
              You don&apos;t have to know what it&apos;s called. Pick a door, answer two questions, and I&apos;ll match you with somebody
              nearby, with the reason, every time.
            </p>
            <AskSheetah />
            <p className="form-note" style={{ marginTop: 40 }}>
              I&apos;m not a crisis service or a doctor. If you&apos;re in danger or thinking about ending your life, call or text 988 in the U.S.,
              or 911 in an emergency.
            </p>
          </div>
        </div>
      </main>
      <Faq items={ASK_FAQ} title="About Ask Sheetah" />
      <SiteFooter />
    </>
  );
}
