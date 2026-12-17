"use client";

import { useEffect, useMemo, useState } from "react";
import { isArchived, type SheetahEvent } from "@/lib/events/core";
import { KEYWORD_GROUPS, type KeywordGroup } from "@/lib/keywords";
import { EventCard, isFree } from "./EventCard";

/**
 * Upcoming events or the archive, with a filter by kind. It checks the clock
 * every minute, so an event leaves the upcoming list (and joins the archive)
 * at 11:59 PM Michigan time on its end date, even between site rebuilds.
 */
export function EventsBrowser({ events, view, builtAt }: { events: SheetahEvent[]; view: "upcoming" | "archive"; builtAt: number }) {
  const [now, setNow] = useState(builtAt);
  const [group, setGroup] = useState<KeywordGroup | "all" | "free" | "evenings">("all");

  useEffect(() => {
    setNow(Date.now());
    const t = setInterval(() => setNow(Date.now()), 60_000);
    return () => clearInterval(t);
  }, []);

  const list = useMemo(() => {
    const inView = events.filter((e) => (view === "archive" ? isArchived(e, now) : !isArchived(e, now)));
    inView.sort((a, b) => (view === "archive" ? +new Date(b.start) - +new Date(a.start) : +new Date(a.start) - +new Date(b.start)));
    return inView;
  }, [events, view, now]);
  const groups = KEYWORD_GROUPS.filter((g) => list.some((e) => e.group === g));
  const evening = (e: SheetahEvent) => !e.allDay && Number(new Intl.DateTimeFormat("en-US", { timeZone: "America/Detroit", hour: "numeric", hourCycle: "h23" }).format(new Date(e.start))) >= 17;
  const shown =
    group === "all" ? list : group === "free" ? list.filter(isFree) : group === "evenings" ? list.filter(evening) : list.filter((e) => e.group === group);
  const hasFree = view === "upcoming" && list.some(isFree);
  const hasEvenings = view === "upcoming" && list.some(evening);

  return (
    <div className="stack" style={{ gap: 20 }}>
      {(groups.length > 1 || hasFree) && (
        <div className="chips" role="group" aria-label="Show only">
          <button type="button" className={`chip${group === "all" ? " on" : ""}`} aria-pressed={group === "all"} onClick={() => setGroup("all")}>
            All
          </button>
          {hasFree && (
            <button type="button" className={`chip${group === "free" ? " on" : ""}`} aria-pressed={group === "free"} onClick={() => setGroup("free")}>
              Free
            </button>
          )}
          {hasEvenings && (
            <button type="button" className={`chip${group === "evenings" ? " on" : ""}`} aria-pressed={group === "evenings"} onClick={() => setGroup("evenings")}>
              Evenings
            </button>
          )}
          {groups.map((g) => (
            <button key={g} type="button" className={`chip${group === g ? " on" : ""}`} aria-pressed={group === g} onClick={() => setGroup(g)}>
              {g}
            </button>
          ))}
        </div>
      )}
      {shown.length ? (
        <ul className="ls event-grid" aria-label={view === "archive" ? "Past events" : "Upcoming events"}>
          {shown.map((e) => (
            <EventCard key={e.id} e={e} archived={view === "archive"} />
          ))}
        </ul>
      ) : (
        <p className="small">{view === "archive" ? "No past events here yet." : "Nothing on here yet. I check for new ones every morning, so try me again tomorrow."}</p>
      )}
    </div>
  );
}
