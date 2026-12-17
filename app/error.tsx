"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { GlyphIcon } from "@/components/Art";

// Shown when a page fails to load: no signal, or something broke on my side.
export default function ErrorPage({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  const [offline, setOffline] = useState(false);
  useEffect(() => {
    setOffline(typeof navigator !== "undefined" && navigator.onLine === false);
  }, []);
  return (
    <main id="main" className="wrap">
      <div className="empty">
        <GlyphIcon g="moon" className="glyph" />
        <h1 className="h2">
          {offline ? "I've lost you." : "Something slipped."} <em>{offline ? "No signal." : "That's on me."}</em>
        </h1>
        <p className="lede" style={{ margin: 0 }}>
          {offline
            ? "No signal, so no matching for now. I'll be here when you're back."
            : "That page didn't load properly. Give it another go, and if it keeps happening, it's me, not you."}
        </p>
        <div className="row" style={{ justifyContent: "center" }}>
          <button type="button" className="btn btn-p" onClick={() => reset()}>Try again</button>
          <Link href="/" className="btn btn-t">Back to the start</Link>
        </div>
      </div>
    </main>
  );
}
