"use client";

import { useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { CrystalInput } from "@/components/CrystalInput";
import { Tbd } from "@/components/Tbd";
import { VISITS } from "@/lib/sample/saved";

const SAY = ["", "One crystal", "Two crystals", "Three crystals", "Four crystals", "Five crystals"];

export function ReviewFlow() {
  const id = useSearchParams().get("v");
  const visit = VISITS.find((v) => v.id === id) ?? VISITS[0];
  const [crystals, setCrystals] = useState(0);
  const [text, setText] = useState("");
  const [posted, setPosted] = useState<"" | "full" | "crystals">("");

  if (posted) {
    return (
      <div className="empty" role="status">
        <p className="eb">Posted · preview</p>
        <h1 className="h2">
          That&apos;s up, <em>babe.</em>
        </h1>
        <p className="lede" style={{ margin: 0 }}>
          {visit.name} will see it in the morning. They might reply, they might not. Either is fine.
        </p>
        <div className="points" style={{ width: "100%", textAlign: "left" }}>
          <span className="small" style={{ margin: 0 }}>
            Points for this <Tbd k="reviewPoints">points, not decided yet</Tbd>
          </span>
          <strong>+{posted === "full" ? 25 : 5}</strong>
        </div>
        <Link href="/saved" className="btn btn-p">Back to Saved</Link>
        <p className="small" style={{ margin: 0 }}>Preview: nothing was posted or saved.</p>
      </div>
    );
  }

  return (
    <form
      className="stack"
      style={{ gap: 20 }}
      onSubmit={(e) => {
        e.preventDefault();
        if (crystals) setPosted(text.trim() ? "full" : "crystals");
      }}
    >
      <p className="small"><Link href="/saved">← Saved</Link></p>
      <p className="eb">{visit.when}</p>
      <h1 className="h2">
        How was <em>{visit.name}?</em>
      </h1>
      <div className="stack" style={{ gap: 6 }}>
        <CrystalInput name="crystals" label={`Rate ${visit.name} in crystals`} onChange={setCrystals} />
        <p className="small" style={{ margin: 0 }} aria-live="polite">
          {crystals ? `${SAY[crystals]} · tap to change` : "Tap a crystal to rate it"}
        </p>
      </div>
      <label className="field">
        <span>Anything you&apos;d want a stranger to know?</span>
        <textarea className="input" value={text} onChange={(e) => setText(e.target.value)} placeholder="Two sentences is plenty." />
      </label>
      <div className="points">
        <span className="small" style={{ margin: 0 }}>
          Crystals and a sentence. <Tbd k="reviewPoints">points, not decided yet</Tbd>
        </span>
        <strong>+25</strong>
      </div>
      <div className="row">
        <button type="submit" className="btn btn-p" disabled={!crystals || !text.trim()}>Post it</button>
        <button type="button" className="btn btn-t" disabled={!crystals} onClick={() => crystals && setPosted("crystals")}>
          Or just the crystals. That helps too.
        </button>
      </div>
    </form>
  );
}
