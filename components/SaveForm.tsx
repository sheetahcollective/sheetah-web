"use client";

import { useState } from "react";

/**
 * A form that saves to Sheetah's Supabase through /api/forms (Dec 18, 2026).
 * If the site isn't connected (a preview without the Supabase settings), it says nothing was saved.
 */
export function SaveForm({
  kind,
  children,
  label,
  done,
  className,
  style,
}: {
  kind: "waitlist" | "event";
  children: React.ReactNode;
  label: string;
  done: string;
  className?: string;
  style?: React.CSSProperties;
}) {
  const [state, setState] = useState<"idle" | "sending" | "sent" | "preview" | "error">("idle");
  const [error, setError] = useState("");
  return (
    <form
      aria-label={label}
      className={className}
      style={style}
      onSubmit={async (e) => {
        e.preventDefault();
        const form = e.currentTarget;
        const data = new FormData(form);
        data.set("page", window.location.pathname);
        setState("sending");
        try {
          const res = await fetch(`/api/forms?kind=${kind}`, { method: "POST", body: data });
          const json = (await res.json()) as { ok: boolean; preview?: boolean; error?: string };
          if (json.ok) {
            setState("sent");
            form.reset();
          } else if (json.preview) setState("preview");
          else {
            setError(json.error || "That didn't send. Please try again.");
            setState("error");
          }
        } catch {
          setError("That didn't send. Please check your connection and try again.");
          setState("error");
        }
      }}
    >
      {children}
      {/* Hidden from people; only bots fill it in */}
      <input type="text" name="website_2" tabIndex={-1} autoComplete="off" aria-hidden="true" style={{ position: "absolute", left: "-9999px", width: 1, height: 1 }} />
      <div role="status" aria-live="polite" style={{ flexBasis: "100%" }}>
        {state === "sending" && <p className="small" style={{ margin: 0 }}>Sending…</p>}
        {state === "sent" && <p className="success" style={{ margin: 0 }}>{done}</p>}
        {state === "preview" && <p className="success" style={{ margin: 0 }}>Thanks. This copy of the site isn&apos;t connected, so nothing was saved.</p>}
        {state === "error" && <p className="small" style={{ margin: 0, color: "var(--danger, #b3261e)" }}>{error}</p>}
      </div>
    </form>
  );
}
