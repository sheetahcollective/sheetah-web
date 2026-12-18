"use client";

import { useEffect, useRef, useState } from "react";

// Phrases the Ask box types out, backspaces and swaps (Mary's wording, Dec 17;
// "help me sleep better" and "a book for my Saturn return" added from her Dec 18 call).
const PHRASES = [
  "sound bath near me",
  "help me sleep better",
  "a book for my Saturn return",
  "holistic fairs in my area",
  "silent retreats",
  "just want to feel like me again",
  "I don't know surprise me!",
  "wired, tired, can't switch off…",
];

const TYPE_MS = 45;
const DELETE_MS = 22;
const HOLD_MS = 1500;
const GAP_MS = 300;
const BLINK_MS = 530;
const CARET = "|";

/**
 * The home page Ask box. Its placeholder types a phrase with a blinking
 * cursor, backspaces it and types the next one. It stops and goes blank as
 * soon as someone taps in or types, and stays still (no cursor) for anyone
 * with reduced motion turned on. The label stays fixed, so screen readers
 * never hear the letters change.
 */
export function TypingAskInput({ name = "say" }: { name?: string }) {
  const [text, setText] = useState(PHRASES[0]);
  const [caret, setCaret] = useState(false);
  const [paused, setPaused] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const blink = useRef<ReturnType<typeof setInterval> | null>(null);

  useEffect(() => {
    if (paused) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (reduce.matches) {
      setText(PHRASES[0]);
      setCaret(false);
      return;
    }

    let phrase = 0;
    let shown = PHRASES[0].length;
    let deleting = true;
    let lastKey = 0;
    setText(PHRASES[0]);
    setCaret(true);

    // Solid while letters are moving, blinking while it rests.
    blink.current = setInterval(() => {
      if (Date.now() - lastKey < BLINK_MS) setCaret(true);
      else setCaret((c) => !c);
    }, BLINK_MS);

    const tick = () => {
      const full = PHRASES[phrase];
      lastKey = Date.now();
      setCaret(true);
      if (deleting) {
        shown -= 1;
        setText(full.slice(0, Math.max(shown, 0)));
        if (shown <= 0) {
          deleting = false;
          phrase = (phrase + 1) % PHRASES.length;
          timer.current = setTimeout(tick, GAP_MS);
          return;
        }
        timer.current = setTimeout(tick, DELETE_MS);
      } else {
        shown += 1;
        setText(full.slice(0, shown));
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
      if (!reduce.matches) return;
      if (timer.current) clearTimeout(timer.current);
      if (blink.current) clearInterval(blink.current);
      setText(PHRASES[0]);
      setCaret(false);
    };
    reduce.addEventListener?.("change", stopOnChange);
    return () => {
      if (timer.current) clearTimeout(timer.current);
      if (blink.current) clearInterval(blink.current);
      reduce.removeEventListener?.("change", stopOnChange);
    };
  }, [paused]);

  return (
    <input
      type="text"
      name={name}
      placeholder={paused ? "" : text + (caret ? CARET : "")}
      autoComplete="off"
      onFocus={() => setPaused(true)}
      onBlur={(e) => {
        if (!e.currentTarget.value) setPaused(false);
      }}
      onInput={() => setPaused(true)}
    />
  );
}
