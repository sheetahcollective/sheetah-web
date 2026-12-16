import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { JsonLd } from "@/components/JsonLd";
import { EventStatus } from "@/components/events/EventStatus";
import { EventBundle } from "@/components/events/EventBundle";
import { EVENTS, eventById, eventsFor, keywordLabel, placeLabel, priceLabel } from "@/lib/events";
import { formatWhen } from "@/lib/events/core";
import { bundleFor } from "@/lib/sample/catalog";
import { breadcrumbs, eventSchema } from "@/lib/schema";
import { pageMeta } from "@/lib/seo";

type Props = { params: Promise<{ id: string }> };

export const dynamicParams = false;
export function generateStaticParams() {
  return EVENTS.map((e) => ({ id: e.id }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const e = eventById((await params).id);
  if (!e) return {};
  const where = e.online ? "online" : e.venue ? `in ${e.venue.city}, Michigan` : "in Michigan";
  const meta = pageMeta({
    title: `${e.title}, ${formatWhen(e, true).split(" · ")[0]}`,
    description: `${keywordLabel(e.keyword)} ${where}, hosted by ${e.organizer.name}. Find it and more Michigan woobeing events on Sheetah.`,
    path: `/events/${e.id}`,
  });
  // Made-up preview events stay out of search engines.
  return e.sample ? { ...meta, robots: { index: false, follow: true } } : meta;
}

export default async function EventPage({ params }: Props) {
  const e = eventById((await params).id);
  if (!e) notFound();
  const builtAt = Date.now();
  const path = `/events/${e.id}`;
  // A paid spot, or a ticket share agreed with the partner, makes the link a paid one.
  const paid = Boolean(e.sponsored || e.ticketShare);
  const rel = paid ? "sponsored noopener" : "noopener";
  const products = bundleFor(e.group).products;
  const more = eventsFor({ slug: e.keyword, group: e.group }, 4, builtAt).filter((o) => o.id !== e.id).slice(0, 3);

  // Sheetah's own words only: what it is, where, and who runs it. No claims.
  const description = `${keywordLabel(e.keyword)} ${e.online ? "online" : `in ${e.venue?.city ?? "Michigan"}, Michigan`}, hosted by ${e.organizer.name}.`;
  const event = {
    ...eventSchema({
      name: e.title,
      path,
      start: e.start,
      end: e.end,
      description,
      online: e.online,
      venue: e.venue ? { name: e.venue.name ?? e.venue.city, city: e.venue.city, region: "MI", street: e.venue.street } : undefined,
      organizer: { name: e.organizer.name, url: e.organizer.url },
      price: e.price?.min,
      ticketUrl: e.url,
    }),
    ...(e.cancelled ? { eventStatus: "https://schema.org/EventCancelled" } : {}),
  };
  const schema = [
    ...(e.sample ? [] : [event]),
    breadcrumbs([
      ["Events", "/events"],
      [e.title, path],
    ]),
  ];

  return (
    <>
      <SiteHeader current="/events" />
      <JsonLd data={schema} />
      <main id="main" className="wrap section-tight">
        <p className="small"><Link href="/events">← Michigan events</Link></p>
        <div className="grid g2" style={{ alignItems: "start", marginTop: 16 }}>
          <div className="stack">
            <div className="row" style={{ gap: 8 }}>
              <EventStatus start={e.start} end={e.end} cancelled={e.cancelled} builtAt={builtAt} />
              {e.sponsored && <span className="badge badge-gold">Sponsored</span>}
              {e.featured && !e.sponsored && <span className="badge badge-gold">Featured partner</span>}
              {e.sample && <span className="badge badge-sample">Sample event</span>}
            </div>
            <p className="eb">{keywordLabel(e.keyword)}</p>
            <h1 className="h2">{e.title}</h1>
            <p className="lede" style={{ marginTop: 8 }}>{formatWhen(e, true)}</p>
            <dl className="event-facts">
              <dt>Where</dt>
              <dd>{placeLabel(e)}{e.venue?.street ? `, ${e.venue.street}` : ""}</dd>
              <dt>Hosted by</dt>
              <dd>
                {e.organizer.listingId ? <Link href={`/listings/${e.organizer.listingId}`}>{e.organizer.name}</Link> : e.organizer.name}
              </dd>
              <dt>Price</dt>
              <dd>{priceLabel(e)}</dd>
            </dl>
            {e.summary && (
              <blockquote className="event-quote">
                <p className="eb" style={{ fontSize: 9.5 }}>From the organizer</p>
                <p style={{ margin: "6px 0 0" }}>{e.summary}</p>
              </blockquote>
            )}
            <div className="row">
              <a className="btn btn-p" href={e.url} rel={rel} target="_blank">
                {e.source.kind === "eventbrite" ? "See it on Eventbrite" : "See it on the organizer's page"}
              </a>
            </div>
            <p className="small" style={{ margin: 0 }}>
              Listed from: {e.source.name}
              {e.alsoOn?.length ? ` (also on ${e.alsoOn.join(", ")})` : ""}. Times are Michigan time. Check the organizer&apos;s page before you go.
              {e.ticketShare ? " Sheetah may earn a share of tickets sold through this link." : ""}
              {e.sponsored ? " The organizer paid for this spot." : ""}
              {e.source.kind === "eventbrite" ? " Sheetah isn't owned or run by Eventbrite." : ""}
            </p>
          </div>
          <EventBundle eventTitle={e.title} ticketHref={e.url} ticketRel={rel} products={products} />
        </div>
        {more.length > 0 && (
          <section aria-labelledby="more-h" style={{ marginTop: 56 }}>
            <h2 id="more-h" className="ct">More {keywordLabel(e.keyword).toLowerCase()} and similar in Michigan</h2>
            <ul className="ls" style={{ marginTop: 16 }}>
              {more.map((o) => (
                <li key={o.id}>
                  <Link href={`/events/${o.id}`}>
                    {o.title}
                    <span className="small">{formatWhen(o)} · {placeLabel(o)}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        )}
      </main>
      <SiteFooter />
    </>
  );
}
