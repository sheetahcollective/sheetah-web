"use client";

import { useState } from "react";
import { CrystalInput } from "./CrystalInput";

/** Asks a member to rate something they booked or bought, in crystals. */
export function ReviewPrompt({ id, name, when, kind }: { id: string; name: string; when: string; kind: "booking" | "purchase" }) {
  const [crystals, setCrystals] = useState(0);
  const [done, setDone] = useState(false);
  if (done) {
    return (
      <p className="success" role="status" style={{ margin: 0 }}>
        Thanks for rating {name}. This is a preview, so nothing was saved yet.
      </p>
    );
  }
  return (
    <form
      className="stack"
      style={{ gap: 8 }}
      aria-label={`Rate ${name}`}
      onSubmit={(e) => {
        e.preventDefault();
        if (crystals) setDone(true);
      }}
    >
      <p style={{ margin: 0 }}>
        <strong>{name}</strong>
        <span className="small"> · {kind === "booking" ? "you went" : "you bought it"} {when}</span>
      </p>
      <CrystalInput name={`rate-${id}`} label={`How many crystals for ${name}?`} onChange={setCrystals} />
      <label className="small" htmlFor={`note-${id}`}>A few words for others (optional)</label>
      <textarea id={`note-${id}`} className="input" rows={2} style={{ minHeight: 64 }} placeholder="What was it like?" />
      <div className="row" style={{ gap: 8 }}>
        <button type="submit" className="btn btn-p btn-sm" disabled={!crystals}>Post rating</button>
        <span className="small">Earns points once ratings are live.</span>
      </div>
    </form>
  );
}
