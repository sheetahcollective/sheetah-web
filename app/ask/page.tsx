import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";
import Image from "next/image";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { AskSheetah, type AskEvent } from "./AskSheetah";
import { upcomingEvents, placeLabel } from "@/lib/events";
import { formatWhen } from "@/lib/events/core";
import { Faq } from "@/components/Faq";
import { ASK_FAQ } from "@/lib/faqs";

export const metadata: Metadata = pageMeta({
  title: "Ask Sheetah",
  description: "Tell Sheetah how you feel and when you are free, and get matched with a practitioner, class or circle, near you or online, anywhere in the U.S.",
  path: "/ask",
});

export default function AskPage() {
  // Michigan events by practice family, for "Coming up near you" on Michigan matches
  const events: AskEvent[] = upcomingEvents()
    .filter((e) => !e.cancelled)
    .slice(0, 60)
    .map((e) => ({ id: e.id, title: e.title, when: formatWhen(e), where: placeLabel(e), group: e.group, sample: e.sample }));
  return (
    <>
      <SiteHeader current="/ask" />
      <main id="main" className="dark starfield">
        <div className="wrap section grid" style={{ gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 340px), 1fr))", gap: 56, alignItems: "start" }}>
          <figure className="ask-figure">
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
            <div className="row" style={{ marginBottom: 16, gap: 12 }}>
              <Image src="/brand/sheetah.jpg" alt="" width={56} height={56} className="ask-avatar" />
              <p className="eb">Ask Sheetah · free, always · anywhere in the U.S.</p>
            </div>
            <AskSheetah events={events} />
          </div>
        </div>
      </main>
      <Faq items={ASK_FAQ} title="About Ask Sheetah" />
      <SiteFooter />
    </>
  );
}
