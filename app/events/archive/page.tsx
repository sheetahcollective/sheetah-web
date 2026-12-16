import Link from "next/link";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { JsonLd } from "@/components/JsonLd";
import { EventsBrowser } from "@/components/events/EventsBrowser";
import { EVENTS, HAS_SAMPLE_EVENTS } from "@/lib/events";
import { breadcrumbs } from "@/lib/schema";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Past woobeing events in Michigan",
  description: "Every Michigan woobeing event Sheetah has listed, kept as a record after it ends.",
  path: "/events/archive",
});

export default function EventsArchivePage() {
  const builtAt = Date.now();
  return (
    <>
      <SiteHeader current="/events" />
      <JsonLd data={breadcrumbs([["Events", "/events"], ["Past events", "/events/archive"]])} />
      <main id="main" className="wrap section-tight">
        <p className="small"><Link href="/events">← Upcoming events</Link></p>
        <h1 className="h2" style={{ marginTop: 16 }}>Past events.</h1>
        <p className="lede">
          An event moves here at 11:59 PM Michigan time on the day it ends, and stays. It&apos;s a record of what Michigan&apos;s woobeing community
          has been gathering for.
        </p>
        {HAS_SAMPLE_EVENTS && (
          <div className="card card-pad" role="note" style={{ background: "#FFF8DC", borderColor: "#E8D48A", margin: "24px 0" }}>
            <strong>These are sample events.</strong> Nothing below is a real event.
          </div>
        )}
        <div style={{ marginTop: 24 }}>
          <EventsBrowser events={EVENTS} view="archive" builtAt={builtAt} />
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
