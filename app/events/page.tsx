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
        <section className="sand">
          <div className="wrap section-tight">
            <p className="eb">Michigan · updated every day</p>
            <h1 className="h2" style={{ marginTop: 12 }}>Woobeing events in Michigan.</h1>
            <p className="lede">
              Sound baths, reiki shares, moon circles, tarot nights and fairs, sent to us by the people who run them. Every event links to the
              organizer&apos;s own page.
            </p>
            <div className="row" style={{ marginTop: 24 }}>
              <Link href="/events/archive" className="btn btn-s btn-sm">Past events</Link>
              <Link href="/events/submit" className="btn btn-p btn-sm">Add your events</Link>
            </div>
          </div>
        </section>
        <div className="wrap section-tight">
          {HAS_SAMPLE_EVENTS && (
            <div className="card card-pad" role="note" style={{ background: "#FFF8DC", borderColor: "#E8D48A", marginBottom: 24 }}>
              <strong>These are sample events.</strong> Real Michigan events load here every day once organizers start sending theirs. Nothing below is a
              real event.
            </div>
          )}
          <EventsBrowser events={EVENTS} view="upcoming" builtAt={builtAt} />
          <p className="small" style={{ marginTop: 32 }}>
            Events are listed in date order, not by who paid. Featured and sponsored events are paid spots and are always labeled.
            {HAS_EVENTBRITE_EVENTS ? " Sheetah isn't owned or run by Eventbrite." : ""}
          </p>
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
