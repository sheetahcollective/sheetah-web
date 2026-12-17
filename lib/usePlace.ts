"use client";

import { useCallback, useEffect, useState } from "react";
import { placeFromGeo, type Place } from "./place";

// The visitor's place, shared by every part of the page that needs it.
// A place they typed is kept in their own browser (localStorage) so they
// don't have to type it again. The connection's guess is kept only for this
// browser tab (sessionStorage), so it's fetched once per visit.

const KEY = "sheetah.place";
const AUTO_KEY = "sheetah.place.auto";
const EVENT = "sheetah:place";

function readTyped(): Place | null {
  try {
    const v = localStorage.getItem(KEY);
    return v ? (JSON.parse(v) as Place) : null;
  } catch {
    return null;
  }
}

function readAuto(): Place | null | undefined {
  try {
    const v = sessionStorage.getItem(AUTO_KEY);
    return v === null ? undefined : (JSON.parse(v) as Place | null);
  } catch {
    return undefined;
  }
}

let pending: Promise<Place | null> | null = null;
function fetchAuto(): Promise<Place | null> {
  pending ??= fetch("/api/where", { cache: "no-store" })
    .then((r) => (r.ok ? r.json() : null))
    .then((geo) => placeFromGeo(geo))
    .catch(() => null)
    .then((p) => {
      try {
        sessionStorage.setItem(AUTO_KEY, JSON.stringify(p));
      } catch {}
      return p;
    });
  return pending;
}

/** Saves (or, with null, forgets) the place the visitor typed. */
export function saveTypedPlace(p: Place | null) {
  try {
    if (p) localStorage.setItem(KEY, JSON.stringify({ ...p, source: "typed" }));
    else localStorage.removeItem(KEY);
  } catch {}
  window.dispatchEvent(new Event(EVENT));
}

export function usePlace() {
  const [typed, setTyped] = useState<Place | null>(null);
  const [auto, setAuto] = useState<Place | null>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    let alive = true;
    const sync = () => setTyped(readTyped());
    sync();
    const cached = readAuto();
    if (cached !== undefined) {
      setAuto(cached);
      setReady(true);
    } else {
      fetchAuto().then((p) => {
        if (!alive) return;
        setAuto(p);
        setReady(true);
      });
    }
    window.addEventListener(EVENT, sync);
    window.addEventListener("storage", sync);
    return () => {
      alive = false;
      window.removeEventListener(EVENT, sync);
      window.removeEventListener("storage", sync);
    };
  }, []);

  const set = useCallback((p: Place | null) => saveTypedPlace(p), []);
  return { place: typed ?? auto, typed, auto, ready, setPlace: set };
}
