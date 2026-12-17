import Link from "next/link";
import { type SheetahEvent } from "@/lib/events/core";
import { placeLabel, priceLabel } from "@/lib/events";
import { Pic } from "@/components/Pic";

const TZ = "America/Detroit";
const dayFmt = new Intl.DateTimeFormat("en-US", { timeZone: TZ, day: "numeric" });
const wdFmt = new Intl.DateTimeFormat("en-US", { timeZone: TZ, weekday: "short" });
const monFmt = new Intl.DateTimeFormat("en-US", { timeZone: TZ, month: "short" });
const timeFmt = new Intl.DateTimeFormat("en-US", { timeZone: TZ, hour: "numeric", minute: "2-digit" });

/** "7pm" or "7:30pm", in Michigan time. */
export function shortTime(iso: string) {
  return timeFmt.format(new Date(iso)).replace(":00", "").replace(" ", "").toLowerCase();
}

export const isFree = (e: SheetahEvent) => Boolean(e.price && (e.price.free || e.price.min === 0));

/**
 * One event as a picture-led card (Dec 17, Mary: lists need images; she liked how
 * offer cards lead with a photo and the price). Photo on top with the date on it,
 * then the title, "7pm · place", the host, and the price large at the bottom.
 * Paid spots are always labeled; the organizer's name is always shown.
 * Use inside <ul className="event-grid">.
 */
export function EventCard({ e, archived = false }: { e: SheetahEvent; archived?: boolean }) {
  const start = new Date(e.start);
  const time = e.allDay ? "All day" : shortTime(e.start);
  const free = isFree(e);
  return (
    <li className={`offer-card${archived ? " is-past" : ""}`}>
      <div className="offer-media">
        <Pic hints={[e.title, e.keyword, e.group]} className="offer-pic" sizes="(max-width: 700px) 100vw, 300px" />
        <div className="offer-date" aria-hidden="true">
          <strong>{dayFmt.format(start)}</strong>
          <span>{monFmt.format(start)}</span>
          <small>{wdFmt.format(start)}</small>
        </div>
        <div className="offer-flags">
          {e.cancelled && <span className="badge badge-pink">Cancelled</span>}
          {archived && <span className="badge badge-sample">Past event</span>}
          {e.sponsored && <span className="badge badge-gold">Sponsored</span>}
          {e.featured && !e.sponsored && <span className="badge badge-gold">Featured partner</span>}
          {e.sample && <span className="badge badge-sample">Sample</span>}
        </div>
      </div>
      <div className="offer-body">
        <p className="t">
          <Link href={`/events/${e.id}`} className="offer-link">{e.title}</Link>
        </p>
        <p className="s">
          <span className="sr-only">{wdFmt.format(start)} {monFmt.format(start)} {dayFmt.format(start)}, </span>
          {time} · {placeLabel(e)}
        </p>
        <p className="s">Hosted by {e.organizer.name}</p>
        <div className="offer-foot">
          {free ? (
            <span className="free-tag offer-price">{priceLabel(e)}</span>
          ) : (
            <span className={`offer-price${e.price ? "" : " is-note"}`}>{priceLabel(e)}</span>
          )}
          <span className="offer-go" aria-hidden="true">See it →</span>
        </div>
      </div>
    </li>
  );
}
