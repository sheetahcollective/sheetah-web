"use client";

import { useState } from "react";
import { parsePlace } from "@/lib/place";
import { usePlace } from "@/lib/usePlace";

/**
 * "Near Detroit, MI · Change". Shows where Sheetah thinks you are and lets you
 * change it by typing a city or ZIP. The change is kept on this device only.
 */
export function LocationBar({ tone = "light", className = "" }: { tone?: "light" | "dark"; className?: string }) {
  const { place, typed, auto, ready, setPlace } = usePlace();
  const [editing, setEditing] = useState(false);
  const [text, setText] = useState("");

  const open = () => {
    setText(typed?.label.replace(/^ZIP /, "") ?? "");
    setEditing(true);
  };

  return (
    <div className={`locbar locbar-${tone} ${className}`} aria-live="polite">
      {!editing ? (
        <p className="locbar-line">
          <span className="locbar-pin" aria-hidden="true" />
          {!ready && !typed ? (
            <span>Finding where you are…</span>
          ) : place ? (
            <span>
              Near <strong>{place.label}</strong>
            </span>
          ) : (
            <span>Where are you? A city or ZIP helps me look nearby.</span>
          )}
          <button type="button" className="locbar-btn" onClick={open}>
            {place ? "Change" : "Add a city or ZIP"}
          </button>
        </p>
      ) : (
        <form
          className="locbar-form"
          aria-label="Change your location"
          onSubmit={(e) => {
            e.preventDefault();
            const p = parsePlace(text);
            if (p) setPlace(p);
            setEditing(false);
          }}
        >
          <label style={{ flex: "1 1 180px", minWidth: 0 }}>
            <span className="sr-only">City, state or ZIP</span>
            <input
              type="text"
              value={text}
              onChange={(e) => setText(e.target.value)}
              placeholder="City, state or ZIP"
              autoComplete="postal-code"
              autoFocus
              maxLength={60}
            />
          </label>
          <button type="submit" className="btn btn-sm btn-p">Save</button>
          {typed && auto && (
            <button
              type="button"
              className="locbar-btn"
              onClick={() => {
                setPlace(null);
                setEditing(false);
              }}
            >
              Use {auto.label} instead
            </button>
          )}
          <button type="button" className="locbar-btn" onClick={() => setEditing(false)}>
            Cancel
          </button>
          <p className="locbar-note">
            {auto ? "I guessed from your internet connection. " : ""}What you type stays on this device.
          </p>
        </form>
      )}
    </div>
  );
}
