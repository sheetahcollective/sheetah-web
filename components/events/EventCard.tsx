import Link from "next/link";
import { formatWhen, type SheetahEvent } from "@/lib/events/core";
import { keywordLabel, placeLabel, priceLabel } from "@/lib/events";

const monthFmt = new Intl.DateTimeFormat("en-US", { timeZone: "America/Detroit", month: "short" });
const dayFmt = new Intl.DateTimeFormat("en-US", { timeZone: "America/Detroit", day: "numeric" });

/** One event in a list. Paid spots are always labeled; the organizer's name is always shown. */
export function EventCard({ e, archived = false }: { e: SheetahEvent; archived?: boolean }) {
  const start = new Date(e.start);
  return (
    <li className="event-card">
      <div className={`event-date tint-${e.featured || e.sponsored ? 2 : 1}`} aria-hidden="true">
        <span>{monthFmt.format(start)}</span>
        <strong>{dayFmt.format(start)}</strong>
      </div>
      <div style={{ minWidth: 0 }}>
        <p className="eb" style={{ fontSize: 9.5 }}>{keywordLabel(e.keyword)} · {e.organizer.name}</p>
        <h3 className="ct" style={{ marginTop: 2 }}>
          <Link href={`/events/${e.id}`} className="event-link">{e.title}</Link>
        </h3>
        <p className="small" style={{ margin: "4px 0 0" }}>
          {formatWhen(e, archived)} · {placeLabel(e)} · {priceLabel(e)}
        </p>
      </div>
      <div className="row" style={{ gap: 6, justifyContent: "end" }}>
        {e.cancelled && <span className="badge badge-pink">Cancelled</span>}
        {archived && <span className="badge badge-sample">Past event</span>}
        {e.sponsored && <span className="badge badge-gold">Sponsored</span>}
        {e.featured && !e.sponsored && <span className="badge badge-gold">Featured partner</span>}
        {e.sample && <span className="badge badge-sample">Sample</span>}
      </div>
    </li>
  );
}
