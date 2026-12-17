"use client";

import { useEffect, useRef, useState } from "react";

// Phrases the Ask box types out, backspaces and swaps (Mary's wording, Dec 17).
const PHRASES = [
  "wired, tired, can't switch off…",
  "sound bath near me",
  "holistic fairs",
  "silent retreats",
  "just want to feel like me again",
  "I don't know, surprise me",
];

const TYPE_MS = 70;
const DELETE_MS = 35;
const HOLD_MS = 1800;
const GAP_MS = 400;

/**
 * The home page Ask box. Its placeholder types a phrase, backspaces it and
 * types the next one. It stops and goes blank as soon as someone taps in or
 * types, and stays still for anyone with reduced motion turned on. The label
 * stays fixed, so screen readers never hear the letters change.
 */
export function TypingAskInput({ name = "say" }: { name?: string }) {
  const [placeholder, setPlaceholder] = useState(PHRASES[0]);
  const [paused, setPaused] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    if (paused) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (reduce.matches) {
      setPlaceholder(PHRASES[0]);
      return;
    }

    let phrase = 0;
    let shown = PHRASES[0].length;
    let deleting = true;
    setPlaceholder(PHRASES[0]);

    const tick = () => {
      const full = PHRASES[phrase];
      if (deleting) {
        shown -= 1;
        setPlaceholder(full.slice(0, Math.max(shown, 0)));
        if (shown <= 0) {
          deleting = false;
          phrase = (phrase + 1) % PHRASES.length;
          timer.current = setTimeout(tick, GAP_MS);
          return;
        }
        timer.current = setTimeout(tick, DELETE_MS);
      } else {
        shown += 1;
        setPlaceholder(full.slice(0, shown));
        if (shown >= full.length) {
          deleting = true;
          timer.current = setTimeout(tick, HOLD_MS);
          return;
        }
        timer.current = setTimeout(tick, TYPE_MS);
      }
    };

    timer.current = setTimeout(tick, HOLD_MS);
    const stopOnChange = () => {
      if (reduce.matches && timer.current) clearTimeout(timer.current);
    };
    reduce.addEventListener?.("change", stopOnChange);
    return () => {
      if (timer.current) clearTimeout(timer.current);
      reduce.removeEventListener?.("change", stopOnChange);
    };
  }, [paused]);

  return (
    <input
      type="text"
      name={name}
      placeholder={paused ? "" : placeholder}
      autoComplete="off"
      onFocus={() => setPaused(true)}
      onBlur={(e) => {
        if (!e.currentTarget.value) setPaused(false);
      }}
      onInput={() => setPaused(true)}
    />
  );
}
