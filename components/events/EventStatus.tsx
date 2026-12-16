"use client";

import { useEffect, useState } from "react";
import { archiveAt } from "@/lib/events/core";

/** "Past event" once it's 11:59 PM Michigan time on the end date, checked every minute. */
export function EventStatus({ start, end, cancelled, builtAt }: { start: string; end: string; cancelled?: boolean; builtAt: number }) {
  const [now, setNow] = useState(builtAt);
  useEffect(() => {
    setNow(Date.now());
    const t = setInterval(() => setNow(Date.now()), 60_000);
    return () => clearInterval(t);
  }, []);
  const past = now >= +archiveAt({ start, end });
  if (cancelled) return <span className="badge badge-pink">Cancelled</span>;
  if (past) return <span className="badge badge-sample">Past event · in the archive</span>;
  if (now >= +new Date(start)) return <span className="badge badge-ok">Happening now</span>;
  return <span className="badge badge-ok">Upcoming</span>;
}
