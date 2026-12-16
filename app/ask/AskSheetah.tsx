"use client";

import { useState } from "react";
import Link from "next/link";
import { bundleFor } from "@/lib/sample/catalog";
import { BundleCard } from "@/components/BundleCard";

const DOORS = [
  { id: "know", title: "I know what I want", line: "You've got a thing in mind. I'll find you the right one." },
  { id: "figure", title: "Help me figure it out", line: "You know how you feel, not what would fix it. That's most people." },
  { id: "look", title: "I'm just having a look", line: "No agenda. Fine by me." },
];

const FEELINGS = ["Can't switch off", "Can't sleep", "Stuck", "Grieving", "Curious", "Want to celebrate"];
const WHEN = ["Tonight", "This weekend", "Any time"];

export function AskSheetah() {
  const [door, setDoor] = useState("figure");
  const [feeling, setFeeling] = useState("");
  const [when, setWhen] = useState("Any time");
  const [text, setText] = useState("");
  const [asked, setAsked] = useState(false);

  return (
    <div className="stack" style={{ gap: 32 }}>
      <div className="grid g3" style={{ gap: 16 }} role="group" aria-label="Pick a door">
        {DOORS.map((d) => (
          <button key={d.id} type="button" className="door" aria-pressed={door === d.id} onClick={() => setDoor(d.id)}>
            <strong>{d.title}</strong>
            <span>{d.line}</span>
          </button>
        ))}
      </div>

      <form
        aria-label="Tell Sheetah what you need"
        onSubmit={(e) => {
          e.preventDefault();
          setAsked(true);
        }}
        className="stack"
        style={{ gap: 24 }}
      >
        <fieldset>
          <legend>1. How are you feeling?</legend>
          <div className="chips">
            {FEELINGS.map((f) => (
              <label key={f} className="check" style={{ borderColor: "rgba(251,247,241,.42)" }}>
                <input type="radio" name="feeling" value={f} checked={feeling === f} onChange={() => setFeeling(f)} />
                {f}
              </label>
            ))}
          </div>
        </fieldset>
        <fieldset>
          <legend>2. When?</legend>
          <div className="chips">
            {WHEN.map((w) => (
              <label key={w} className="check" style={{ borderColor: "rgba(251,247,241,.42)" }}>
                <input type="radio" name="when" value={w} checked={when === w} onChange={() => setWhen(w)} />
                {w}
              </label>
            ))}
          </div>
        </fieldset>
        <label style={{ borderTop: "1px solid rgba(251,247,241,.42)", borderBottom: "1px solid rgba(251,247,241,.42)", padding: "16px 0" }}>
          <span className="sr-only">Anything else?</span>
          <input
            type="text"
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="Or say it however it comes out. Messy counts."
            style={{ width: "100%", border: 0, background: "transparent", fontFamily: "var(--serif)", fontStyle: "italic", fontSize: 24, color: "var(--cream)" }}
          />
        </label>
        <div className="row">
          <button type="submit" className="btn btn-c">Match me</button>
          <span className="form-note" style={{ margin: 0 }}>Preview: matching switches on in Michigan first. Nothing you type here is sent or saved.</span>
        </div>
      </form>

      {asked && (
        <div className="card card-pad" role="status" style={{ color: "var(--ink)" }}>
          <div className="row between">
            <p className="eb">A sample match{when !== "Any time" ? ` · ${when.toLowerCase()}` : ""}</p>
            <span className="badge badge-sample">Sample</span>
          </div>
          <p className="ct" style={{ marginTop: 8, fontSize: 25 }}>The Long Exhale</p>
          <p className="small" style={{ margin: "4px 0 0" }}>Restorative sound · 6 mi · evenings</p>
          <p className="quote" style={{ margin: "12px 0 0" }}>
            “You said {feeling ? feeling.toLowerCase() : "you need a reset"}. She keeps evening slots for people coming straight from work.”
          </p>
          <p className="small" style={{ margin: "16px 0 0" }}>
            Real matches come with the real reason, once Ask Sheetah is live. Meanwhile, <Link href="/search?q=Sound%20bath">search sound baths</Link>.
          </p>
        </div>
      )}

      {asked && (
        <BundleCard
          bundle={bundleFor("Energy and sound")}
          title="Pair it with"
          intro="Every match comes with one related experience and a few things to take home. Add one, or add all as a bundle."
          bundleName="Sample match bundle"
        />
      )}
    </div>
  );
}
