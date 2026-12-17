"use client";

import { useEffect, useState } from "react";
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
  const [thinking, setThinking] = useState(false);
  // Dec 17: the home page's ask box sends ?say=…; start the match with it
  useEffect(() => {
    const say = new URLSearchParams(window.location.search).get("say");
    if (say) {
      setText(say.slice(0, 200));
      setAsked(true);
      setThinking(true);
    }
  }, []);
  useEffect(() => {
    if (!thinking) return;
    const t = setTimeout(() => setThinking(false), 1100);
    return () => clearTimeout(t);
  }, [thinking]);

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
          setThinking(true);
        }}
        className="stack"
        style={{ gap: 24 }}
      >
        <fieldset>
          <legend>1. How are you feeling?</legend>
          <div className="chips ask-chips">
            {FEELINGS.map((f) => (
              <label key={f} className={`chip${feeling === f ? " on" : ""}`}>
                <input type="radio" name="feeling" value={f} checked={feeling === f} onChange={() => setFeeling(f)} className="sr-only" />
                {f}
              </label>
            ))}
          </div>
        </fieldset>
        <fieldset>
          <legend>2. When?</legend>
          <div className="chips ask-chips">
            {WHEN.map((w) => (
              <label key={w} className={`chip${when === w ? " on" : ""}`}>
                <input type="radio" name="when" value={w} checked={when === w} onChange={() => setWhen(w)} className="sr-only" />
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
        <p className="form-note" style={{ margin: 0 }}>
          If you&apos;re in danger or thinking about ending your life, call or text 988 in the U.S., or 911 in an emergency.
        </p>
      </form>

      {asked && thinking && (
        <p className="thinking" role="status">
          Reading what you said… <span style={{ opacity: .7 }}>checking what&apos;s near you.</span>
        </p>
      )}

      {asked && !thinking && (
        <div className="card card-pad stack" role="status" style={{ color: "var(--ink)", gap: 6 }}>
          <p className="small" style={{ margin: 0, fontStyle: "italic" }}>That&apos;s plenty. I can work with that.</p>
          <div className="row between" style={{ marginTop: 8 }}>
            <p className="match-rate" style={{ margin: 0 }}>92% match rate</p>
            <span className="badge badge-sample">Sample</span>
          </div>
          <p className="ct" style={{ fontSize: 25 }}>Slow Tide Sound Room</p>
          <p className="small" style={{ margin: 0 }}>Restorative sound · 6 mi · {when === "Any time" ? "evenings" : when.toLowerCase()}</p>
          <p className="why-quote" style={{ marginTop: 8 }}>
            “You said {feeling ? feeling.toLowerCase() : text ? `‘${text.trim().slice(0, 60)}’` : "you need a reset"}. They keep evening slots for people coming straight from work.”
          </p>
          <div className="row" style={{ marginTop: 12 }}>
            <Link href="/search?q=Sound%20bath" className="btn btn-p btn-sm">See the details</Link>
            <Link href="/saved" className="btn btn-s btn-sm">Save</Link>
          </div>
          <p className="small" style={{ margin: "12px 0 0" }}>
            Real matches come with the real reason, once I&apos;m live. If nothing nearby fits, I&apos;ll tell you, and offer to look a bit
            further out. I&apos;d rather send you nothing than send you something wrong.
          </p>
        </div>
      )}

      {asked && !thinking && (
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
