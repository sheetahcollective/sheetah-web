import Link from "next/link";
import { type SheetahEvent } from "@/lib/events/core";
import { placeLabel, priceLabel } from "@/lib/events";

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
 * One event in a list, date first, as in the app designs: the day in big
 * serif, the weekday in pink, then the title and "7pm · place · price".
 * Paid spots are always labeled; the organizer's name is always shown.
 */
export function EventCard({ e, archived = false }: { e: SheetahEvent; archived?: boolean }) {
  const start = new Date(e.start);
  const time = e.allDay ? "All day" : shortTime(e.start);
  return (
    <li className="event-card">
      <div className="event-day" aria-hidden="true">
        <strong>{dayFmt.format(start)}</strong>
        <span>{wdFmt.format(start)}</span>
        <small>{monFmt.format(start)}</small>
      </div>
      <div style={{ minWidth: 0 }}>
        <p className="t">
          <Link href={`/events/${e.id}`} className="event-link">{e.title}</Link>
        </p>
        <p className="s">
          <span className="sr-only">{wdFmt.format(start)} {monFmt.format(start)} {dayFmt.format(start)}, </span>
          {time} · {placeLabel(e)} · {isFree(e) ? <span className="free-tag">{priceLabel(e)}</span> : priceLabel(e)}
        </p>
        <p className="s" style={{ marginTop: 2 }}>Hosted by {e.organizer.name}</p>
      </div>
      <div className="badges">
        {e.cancelled && <span className="badge badge-pink keep">Cancelled</span>}
        {archived && <span className="badge badge-sample">Past event</span>}
        {e.sponsored && <span className="badge badge-gold keep">Sponsored</span>}
        {e.featured && !e.sponsored && <span className="badge badge-gold keep">Featured partner</span>}
        {e.sample && <span className="badge badge-sample">Sample</span>}
        <span className="arrow" aria-hidden="true">→</span>
      </div>
    </li>
  );
}
