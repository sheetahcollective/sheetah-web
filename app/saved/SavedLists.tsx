"use client";

import { useState } from "react";
import Link from "next/link";
import { Art, GlyphIcon } from "@/components/Art";
import { Tbd } from "@/components/Tbd";
import { SAVED, VISITS } from "@/lib/sample/saved";

const NUM = ["No", "One", "Two", "Three", "Four", "Five", "Six", "Seven", "Eight", "Nine", "Ten"];
const count = (n: number, one: string, many: string) => `${NUM[n] ?? n} ${n === 1 ? one : many}`;

export function SavedLists() {
  const [tab, setTab] = useState<"saved" | "been">("saved");
  const [items, setItems] = useState(SAVED);

  return (
    <div className="stack" style={{ gap: 20 }}>
      <div className="seg" role="group" aria-label="Show">
        <button type="button" aria-pressed={tab === "saved"} onClick={() => setTab("saved")}>Saved</button>
        <button type="button" aria-pressed={tab === "been"} onClick={() => setTab("been")}>Been there</button>
      </div>

      {tab === "saved" && items.length > 0 && (
        <>
          <div>
            <p className="eb">{count(items.length, "thing", "things")}</p>
            <h1 className="h2" style={{ marginTop: 12 }}>
              Kept for <em>later.</em>
            </h1>
          </div>
          <div className="heads-up" role="note">
            <p style={{ fontWeight: 600 }}>{items[0].name} is open this evening.</p>
            <p className="small">You saved it {items[0].savedAgo}. I&apos;ll only nudge you like this when something&apos;s about to go.</p>
          </div>
          <ul className="rows">
            {items.map((s) => (
              <li key={s.id}>
                <div className="row-item">
                  <Art g={s.glyph} tint={s.tint} className="thumb" hints={[s.q, s.line]} />
                  <div style={{ minWidth: 0 }}>
                    <p className="t">
                      <Link href={`/search?q=${encodeURIComponent(s.q)}`} style={{ color: "inherit", textDecoration: "none" }}>{s.name}</Link>
                    </p>
                    <p className="s">{s.line}</p>
                    <p className="match-rate" style={{ margin: "2px 0 0" }}>{s.match}% match rate</p>
                  </div>
                  <button type="button" className="btn btn-t" onClick={() => setItems((all) => all.filter((x) => x.id !== s.id))} aria-label={`Remove ${s.name}`}>
                    Remove
                  </button>
                </div>
              </li>
            ))}
          </ul>
          <p className="small">
            Preview only: removing something here lasts until the page reloads.{" "}
            <button type="button" className="btn btn-t" style={{ minHeight: 0, fontSize: 12.5 }} onClick={() => setItems([])}>
              See the empty list
            </button>
          </p>
        </>
      )}

      {tab === "saved" && items.length === 0 && (
        <div className="empty">
          <GlyphIcon g="moon" className="glyph" />
          <h1 className="h2">
            Nothing in here <em>yet.</em>
          </h1>
          <p className="lede" style={{ margin: 0 }}>
            Tap the heart on anything you fancy thinking about. I&apos;ll nudge you if it&apos;s about to go.
          </p>
          <div className="row" style={{ justifyContent: "center" }}>
            <Link href="/" className="btn btn-p">Have a wander</Link>
            <Link href="/ask" className="btn btn-t">Or just ask me for something</Link>
          </div>
          <button type="button" className="btn btn-t" style={{ fontSize: 12.5 }} onClick={() => setItems(SAVED)}>
            Bring the sample list back
          </button>
        </div>
      )}

      {tab === "been" && (
        <>
          <div>
            <p className="eb">{count(VISITS.length, "visit", "visits")}</p>
            <h1 className="h2" style={{ marginTop: 12 }}>
              Where you&apos;ve <em>been.</em>
            </h1>
            <p className="lede">Nothing here is public. Reviews are, if you write one.</p>
          </div>
          <ul className="rows">
            {VISITS.map((v) => (
              <li key={v.id}>
                <div className="row-item">
                  <Art g={v.glyph} tint={v.tint} className="thumb" hints={[v.what]} />
                  <div style={{ minWidth: 0 }}>
                    <p className="t">{v.name}</p>
                    <p className="s">{v.what} · {v.when}</p>
                  </div>
                  {v.reviewed ? (
                    <span className="small" style={{ fontWeight: 600, color: "var(--green)" }}>✓ Reviewed</span>
                  ) : (
                    <Link href={`/saved/review?v=${v.id}`} className="btn btn-sm btn-s">How was it?</Link>
                  )}
                </div>
              </li>
            ))}
          </ul>
          <p className="small">
            Points for visits and reviews: <Tbd k="reviewPoints">points, not decided yet</Tbd>
          </p>
        </>
      )}
    </div>
  );
}
