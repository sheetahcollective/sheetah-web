"use client";

import { useState } from "react";
import { SAMPLE_SIGNALS, SIGNAL_LABEL, interests, recommend, type Signal } from "@/lib/sample/recommend";
import { CrystalRating } from "./CrystalRating";

/** Lets a member see and clear what their profile has learned. Preview only: changes last until the page reloads. */
export function ProfileLearned() {
  const [signals, setSignals] = useState<Signal[]>(SAMPLE_SIGNALS);
  const [learning, setLearning] = useState(true);
  const [cleared, setCleared] = useState(false);
  const ranked = interests(signals);
  const picks = recommend(signals);

  return (
    <div className="grid g2" style={{ alignItems: "start", gap: 32, marginTop: 32 }}>
      <div className="stack" style={{ gap: 24 }}>
        <section aria-labelledby="int-h" className="card card-pad stack">
          <h2 id="int-h" className="ct" style={{ margin: 0 }}>What you seem to be into</h2>
          {ranked.length ? (
            <ul className="ls">
              {ranked.map(([g, n]) => (
                <li key={g} className="row between" style={{ padding: "8px 0", borderTop: "1px solid var(--line)" }}>
                  <span>{g}</span>
                  <span className="small">{n >= 5 ? "a lot" : n >= 3 ? "often" : "a little"}</span>
                </li>
              ))}
            </ul>
          ) : (
            <p className="small" style={{ margin: 0 }}>Nothing yet. Your picks will be general until you search, save or book.</p>
          )}
          {picks.wildcard && ranked.length > 0 && (
            <p className="small" style={{ margin: 0 }}>Your wildcard right now comes from outside these, on purpose.</p>
          )}
        </section>

        <section aria-labelledby="ctl-h" className="card card-pad stack">
          <h2 id="ctl-h" className="ct" style={{ margin: 0 }}>Your controls</h2>
          <label className="check plain">
            <input type="checkbox" checked={learning} onChange={(e) => setLearning(e.target.checked)} />
            <span>Keep learning from what I do on Sheetah</span>
          </label>
          {!learning && (
            <p className="small" style={{ margin: 0 }}>Learning is off. Nothing new is added, and your picks stay general.</p>
          )}
          <button
            type="button"
            className="btn btn-s btn-sm"
            style={{ alignSelf: "start" }}
            disabled={!signals.length}
            onClick={() => {
              setSignals([]);
              setCleared(true);
            }}
          >
            Clear everything
          </button>
          {cleared && (
            <p className="success" role="status" style={{ margin: 0 }}>
              Cleared. In this preview it comes back when you reload the page.
            </p>
          )}
        </section>
      </div>

      <section aria-labelledby="sig-h" className="card card-pad stack">
        <h2 id="sig-h" className="ct" style={{ margin: 0 }}>Everything it has learned from</h2>
        {signals.length ? (
          <ul className="ls">
            {signals.map((s) => (
              <li key={s.id} className="row between" style={{ padding: "10px 0", borderTop: "1px solid var(--line)", flexWrap: "nowrap" }}>
                <span style={{ minWidth: 0 }}>
                  <span className="small">{SIGNAL_LABEL[s.kind]} · {s.date}</span>
                  <span style={{ display: "block" }}>{s.label}</span>
                  {s.kind === "rating" && s.crystals ? <CrystalRating value={s.crystals} showValue={false} /> : null}
                </span>
                <button
                  type="button"
                  className="btn btn-s btn-sm"
                  onClick={() => setSignals((all) => all.filter((x) => x.id !== s.id))}
                  aria-label={`Remove: ${SIGNAL_LABEL[s.kind]} ${s.label}`}
                >
                  Remove
                </button>
              </li>
            ))}
          </ul>
        ) : (
          <p className="small" style={{ margin: 0 }}>Nothing here. Sheetah has nothing about you to go on.</p>
        )}
        <p className="small" style={{ margin: 0 }}>Sample member and history. Removing an item here doesn&apos;t cancel a booking or delete a rating you posted.</p>
      </section>
    </div>
  );
}
