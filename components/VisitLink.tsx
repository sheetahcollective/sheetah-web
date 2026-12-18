"use client";

import { tagged } from "@/lib/visit";

/**
 * The main button on a result: goes straight to the business's own website (Mary, Dec 18:
 * website only, so the clicks come through Sheetah) and counts the click on the way out.
 * Sample results have no real website, so they show the button greyed out.
 */
export function VisitLink({
  url,
  name,
  keyword,
  place,
  source,
  small = false,
}: {
  url?: string;
  name: string;
  keyword?: string;
  place?: string;
  source: "search" | "ask";
  small?: boolean;
}) {
  const cls = `btn btn-p visit-btn${small ? " btn-sm" : ""}`;
  if (!url) {
    return (
      <span className={`${cls} is-sample`} aria-disabled="true" title="Sample result: real results link to the business's own site">
        Visit their site
      </span>
    );
  }
  const count = () => {
    try {
      const body = JSON.stringify({ url, name, keyword, place, source, page: window.location.pathname });
      if (!navigator.sendBeacon?.("/api/clicks", new Blob([body], { type: "text/plain" }))) {
        void fetch("/api/clicks", { method: "POST", body, keepalive: true });
      }
    } catch {
      /* counting never blocks the visit */
    }
  };
  return (
    <a className={cls} href={tagged(url)} target="_blank" rel="noopener nofollow" onClick={count} onAuxClick={count}>
      Visit their site <span aria-hidden="true">→</span>
      <span className="sr-only"> (opens {name}&apos;s website in a new tab)</span>
    </a>
  );
}
