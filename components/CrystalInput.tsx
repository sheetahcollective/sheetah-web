"use client";

import { useState } from "react";
import { CrystalIcon } from "./CrystalIcon";

/** Pick 1 to 5 crystals. Used by review prompts. */
export function CrystalInput({ name, label, onChange }: { name: string; label: string; onChange?: (n: number) => void }) {
  const [value, setValue] = useState(0);
  const [hover, setHover] = useState(0);
  const shown = hover || value;
  return (
    <fieldset className="crystal-input" onMouseLeave={() => setHover(0)}>
      <legend className="sr-only">{label}</legend>
      {[1, 2, 3, 4, 5].map((n) => (
        <label key={n} onMouseEnter={() => setHover(n)} className={n <= shown ? "on" : undefined}>
          <input
            type="radio"
            name={name}
            value={n}
            checked={value === n}
            onChange={() => {
              setValue(n);
              onChange?.(n);
            }}
            className="sr-only"
          />
          <CrystalIcon size={26} filled={n <= shown} />
          <span className="sr-only">{n} crystal{n === 1 ? "" : "s"}</span>
        </label>
      ))}
    </fieldset>
  );
}
