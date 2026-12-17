"use client";

import { useEffect, useState } from "react";
import { parsePlace } from "@/lib/place";
import { saveTypedPlace, usePlace } from "@/lib/usePlace";

/**
 * The search form's "Where" box. Starts with the visitor's place (what they
 * typed before, or the rough guess from their connection) when the page
 * didn't get one, and remembers what they type on this device.
 */
export function WhereInput({ where = "" }: { where?: string }) {
  const { place } = usePlace();
  const [value, setValue] = useState(where);
  const [touched, setTouched] = useState(false);
  useEffect(() => {
    if (!where && !touched && place) setValue(place.label.replace(/^ZIP /, ""));
  }, [place, where, touched]);
  return (
    <input
      type="text"
      name="where"
      value={value}
      onChange={(e) => {
        setTouched(true);
        setValue(e.target.value);
      }}
      onBlur={() => {
        const p = parsePlace(value);
        if (touched && p) saveTypedPlace(p);
      }}
      placeholder="City, state or ZIP"
      autoComplete="postal-code"
      maxLength={60}
    />
  );
}
