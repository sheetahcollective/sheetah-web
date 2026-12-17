import Link from "next/link";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { JsonLd } from "@/components/JsonLd";
import { EventsBrowser } from "@/components/events/EventsBrowser";
import { EVENTS, HAS_EVENTBRITE_EVENTS, HAS_SAMPLE_EVENTS } from "@/lib/events";
import { breadcrumbs } from "@/lib/schema";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Woobeing events in Michigan",
  description: "Sound baths, reiki shares, moon circles, tarot nights, psychic fairs and more across Michigan. New events load every day.",
  path: "/events",
});

export default function EventsPage() {
  const builtAt = Date.now();
  return (
    <>
      <SiteHeader current="/events" />
      <JsonLd data={breadcrumbs([["Events", "/events"]])} />
      <main id="main">
        <section>
          <div className="wrap section-tight" style={{ paddingBottom: 24 }}>
            <p className="eb">Within Michigan · updated every morning</p>
            <h1 className="h2" style={{ marginTop: 12 }}>
              Happening <em>this month.</em>
            </h1>
            <p className="lede">
              Sound baths, reiki shares, moon circles, tarot nights and fairs. The people who run them send them to me, and every one links
              to their own page, so you book with them directly.
            </p>
            <div className="row" style={{ marginTop: 20 }}>
              <Link href="/events/submit" className="btn btn-p btn-sm">Add your events</Link>
              <Link href="/events/archive" className="btn btn-t">Past events</Link>
            </div>
          </div>
        </section>
        <div className="wrap" style={{ paddingBottom: 48 }}>
          {HAS_SAMPLE_EVENTS && (
            <div className="card card-pad" role="note" style={{ background: "#FFF8DC", borderColor: "#E8D48A", marginBottom: 24 }}>
              <strong>These are sample events I made up.</strong> Real Michigan events load here every morning once organizers start sending
              theirs.
            </div>
          )}
          <EventsBrowser events={EVENTS} view="upcoming" builtAt={builtAt} />
          <p className="small" style={{ marginTop: 32 }}>
            I list events by date, not by who paid. Featured and sponsored events are paid spots, and I always label them.
            {HAS_EVENTBRITE_EVENTS ? " Sheetah isn't owned or run by Eventbrite." : ""}
          </p>
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
