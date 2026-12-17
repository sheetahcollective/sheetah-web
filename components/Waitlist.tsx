"use client";

import { useEffect, useState } from "react";
import { PreviewForm } from "./PreviewForm";

/**
 * "Bring Sheetah to your city": a sign-up for people outside Michigan, which
 * also shows where to grow next (Dec 17, 2026). Preview only: it saves nothing
 * until the free Supabase project is set up and a sign-ups table is added.
 */
export function Waitlist({ where = "" }: { where?: string }) {
  const [city, setCity] = useState(where);
  useEffect(() => setCity((c) => c || where), [where]);
  return (
    <section aria-labelledby="waitlist-h" className="card card-pad waitlist" style={{ color: "var(--ink)" }}>
      <h3 id="waitlist-h" className="ct" style={{ margin: 0 }}>
        Bring Sheetah to <em>{where ? where.replace(/^ZIP /, "") : "your city"}.</em>
      </h3>
      <p className="small" style={{ margin: "6px 0 12px" }}>
        Partners I&apos;ve checked, that you can book here, are in Michigan for now. Tell me where you are and I&apos;ll let you know when I
        get there. The more of you in one place, the sooner I come.
      </p>
      <PreviewForm
        label="Bring Sheetah to your city"
        className="waitlist-form"
        done="Thanks, babe. This sign-up is a preview, so nothing was sent or saved yet."
      >
        <label style={{ flex: "1 1 180px" }}>
          <span className="eb">City or ZIP</span>
          <input type="text" name="city" value={city} onChange={(e) => setCity(e.target.value)} required maxLength={60} autoComplete="postal-code" />
        </label>
        <label style={{ flex: "2 1 220px" }}>
          <span className="eb">Email</span>
          <input type="email" name="email" required autoComplete="email" placeholder="you@example.com" />
        </label>
        <button type="submit" className="btn btn-p">Tell me when</button>
        <p className="form-note" style={{ flexBasis: "100%", margin: 0 }}>
          I&apos;ll only use your email to tell you when Sheetah reaches you.
        </p>
      </PreviewForm>
    </section>
  );
}
