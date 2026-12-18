"use client";

import { useState } from "react";
import { Pic } from "@/components/Pic";
import type { Thumb } from "@/lib/search/thumbs";

/** The business's own picture if the search service sent one, otherwise (or if it fails) a Sheetah photo. */
export function WebThumb({ t }: { t: Thumb }) {
  const [failed, setFailed] = useState(false);
  if (t.src && !failed) {
    // eslint-disable-next-line @next/next/no-img-element -- the service's own image, shown as sent
    return <img src={t.src} alt="" className="pic thumb" loading="lazy" referrerPolicy="no-referrer" onError={() => setFailed(true)} />;
  }
  return <Pic pic={t.pic} alt="" className="thumb" sizes="96px" />;
}
