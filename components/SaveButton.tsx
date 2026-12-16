"use client";

import { useState } from "react";
import { JoinPrompt } from "./JoinPrompt";

/** Save a result. Signed-out visitors get the free-account invite. */
export function SaveButton({ name, signedIn = false }: { name: string; signedIn?: boolean }) {
  const [saved, setSaved] = useState(false);
  return (
    <div className="save-wrap">
      <button
        type="button"
        className="btn btn-sm btn-s"
        aria-pressed={saved}
        aria-label={saved ? `Saved ${name}` : `Save ${name}`}
        onClick={() => setSaved((s) => !s)}
      >
        {saved ? "Saved" : "Save"}
      </button>
      {saved && !signedIn && <JoinPrompt reason="save" compact />}
    </div>
  );
}
