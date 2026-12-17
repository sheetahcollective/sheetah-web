import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { JsonLd } from "@/components/JsonLd";
import { EventStatus } from "@/components/events/EventStatus";
import { EventBundle } from "@/components/events/EventBundle";
import { shortTime } from "@/components/events/EventCard";
import { SaveButton } from "@/components/SaveButton";
import { Art, type Glyph } from "@/components/Art";
import { EVENTS, eventById, eventsFor, keywordLabel, placeLabel, priceLabel } from "@/lib/events";
import { formatWhen } from "@/lib/events/core";
import { bundleFor } from "@/lib/sample/catalog";
import { breadcrumbs, eventSchema } from "@/lib/schema";
import { pageMeta } from "@/lib/seo";

type Props = { params: Promise<{ id: string }> };

const longDay = new Intl.DateTimeFormat("en-US", { timeZone: "America/Detroit", weekday: "long" });
const dayNum = new Intl.DateTimeFormat("en-US", { timeZone: "America/Detroit", day: "numeric" });
const monthName = new Intl.DateTimeFormat("en-US", { timeZone: "America/Detroit", month: "long" });
const ordinal = (n: number) => `${n}${n % 100 >= 11 && n % 100 <= 13 ? "th" : ["th", "st", "nd", "rd"][n % 10] ?? "th"}`;
const GLYPH: Record<string, Glyph> = {
  "Energy and sound": "wave",
  "Spiritual and intuitive": "eye",
  "Movement and mindfulness": "sun",
  "Body therapies": "leaf",
  "Holistic health": "leaf",
  "Circles and ceremony": "moon",
  Shops: "star",
  Retreats: "sun",
};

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
        <p className="small"><Link href="/events">← Happening this month</Link></p>
        <div className="grid g2" style={{ alignItems: "start", marginTop: 16 }}>
          <div className="stack" style={{ gap: 16 }}>
            <Art g={GLYPH[e.group] ?? "moon"} tint={e.group === "Circles and ceremony" ? "tint-1" : "tint-2"} hints={[e.keyword, e.title, e.group]} eager style={{ borderRadius: 16, aspectRatio: "16 / 7" }} />
            <div className="row" style={{ gap: 8 }}>
              <EventStatus start={e.start} end={e.end} cancelled={e.cancelled} builtAt={builtAt} />
              {e.sponsored && <span className="badge badge-gold">Sponsored</span>}
              {e.featured && !e.sponsored && <span className="badge badge-gold">Featured partner</span>}
              {e.sample && <span className="badge badge-sample">Sample event</span>}
            </div>
            <p className="when-eb">
              {longDay.format(new Date(e.start))} {ordinal(Number(dayNum.format(new Date(e.start))))} {monthName.format(new Date(e.start))}
              {e.allDay ? " · all day" : ` · ${shortTime(e.start)}`}
            </p>
            <h1 className="h2">{e.title}</h1>
            <p className="eb">{keywordLabel(e.keyword)}</p>
            <dl className="facts">
              <dt>When</dt>
              <dd>{formatWhen(e, true)}</dd>
              <dt>Cost</dt>
              <dd>{priceLabel(e)}</dd>
              <dt>Where</dt>
              <dd>{placeLabel(e)}{e.venue?.street ? `, ${e.venue.street}` : ""}</dd>
              <dt>Who</dt>
              <dd>
                {e.organizer.listingId ? <Link href={`/listings/${e.organizer.listingId}`}>{e.organizer.name}</Link> : e.organizer.name}
              </dd>
            </dl>
            <div className="row" style={{ alignItems: "start" }}>
              <a className="btn btn-p" href={e.url} rel={rel} target="_blank">
                {e.source.kind === "eventbrite" ? "Book on Eventbrite" : "Book on their page"}
              </a>
              <SaveButton name={e.title} />
            </div>
            {e.summary && (
              <blockquote className="event-quote">
                <p className="eb" style={{ fontSize: 9.5, fontStyle: "normal", fontFamily: "var(--sans)" }}>In the organizer&apos;s words</p>
                <p style={{ margin: "6px 0 0" }}>“{e.summary}”</p>
              </blockquote>
            )}
            <p className="small" style={{ margin: 0 }}>
              Listed from: {e.source.name}
              {e.alsoOn?.length ? ` (also on ${e.alsoOn.join(", ")})` : ""}. Times are Michigan time. Have a look at their page before you go, in case
              anything&apos;s changed.
              {e.ticketShare ? " Sheetah may earn a share of tickets sold through this link." : ""}
              {e.sponsored ? " The organizer paid for this spot." : ""}
              {e.source.kind === "eventbrite" ? " Sheetah isn't owned or run by Eventbrite." : ""}
            </p>
          </div>
          <EventBundle eventTitle={e.title} eventKeyword={e.keyword} ticketHref={e.url} ticketRel={rel} products={products} />
        </div>
        {more.length > 0 && (
          <section aria-labelledby="more-h" style={{ marginTop: 56 }}>
            <h2 id="more-h" className="h3">If you like this, <em>try these.</em></h2>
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
