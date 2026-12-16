"use client";

import { useState } from "react";
import Link from "next/link";

const COPY = {
  search: {
    title: "Want Sheetah to remember what you're into?",
    line: "Make a free account and she learns from what you search, save and book, then picks bundles and a wildcard just for you.",
  },
  save: {
    title: "Saved on this device. Keep it everywhere?",
    line: "A free account keeps your saves on every device and starts learning what you love.",
  },
  cart: {
    title: "In your cart. Make it yours?",
    line: "A free account keeps your cart, earns points on bookings, and gets better picks every time.",
  },
} as const;

/** Invites a visitor to make a free account (decided Dec 16). */
export function JoinPrompt({ reason, compact = false }: { reason: keyof typeof COPY; compact?: boolean }) {
  const [closed, setClosed] = useState(false);
  if (closed) return null;
  const c = COPY[reason];
  return (
    <aside className={`join-prompt${compact ? " compact" : ""}`} aria-label="Make a free account">
      <div style={{ minWidth: 0 }}>
        <p className="join-title">{c.title}</p>
        {!compact && <p className="small" style={{ margin: "4px 0 0" }}>{c.line} Free, no card.</p>}
      </div>
      <div className="row" style={{ gap: 8, flexShrink: 0 }}>
        <Link href={`/join?from=${reason}`} className="btn btn-p btn-sm">Join free</Link>
        <button type="button" className="btn btn-s btn-sm" onClick={() => setClosed(true)}>Not now</button>
      </div>
    </aside>
  );
}
