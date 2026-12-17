// Picture boxes: an illustration (components/Pic) when hints are given, otherwise
// a celestial mark on a soft tint.

import { Pic } from "./Pic";
import type { Pic as PicName } from "@/lib/images";

export type Glyph = "moon" | "star" | "sun" | "eye" | "wave" | "leaf";

const PATHS: Record<Glyph, React.ReactNode> = {
  moon: <path d="M30 6a18 18 0 1 0 12 30A15 15 0 0 1 30 6Z" />,
  star: <path d="M24 4l4.6 14.2H43l-11.7 8.6 4.5 14.2L24 32.4 12.2 41l4.5-14.2L5 18.2h14.4Z" />,
  sun: (
    <>
      <circle cx="24" cy="24" r="9" />
      <path d="M24 3v7M24 38v7M3 24h7M38 24h7M9 9l5 5M34 34l5 5M9 39l5-5M34 14l5-5" />
    </>
  ),
  eye: (
    <>
      <path d="M3 24s8-13 21-13 21 13 21 13-8 13-21 13S3 24 3 24Z" />
      <circle cx="24" cy="24" r="6" />
    </>
  ),
  wave: <path d="M3 18c5-6 9-6 14 0s9 6 14 0 9-6 14 0M3 30c5-6 9-6 14 0s9 6 14 0 9-6 14 0" />,
  leaf: <path d="M8 40C8 18 22 8 42 6c-2 20-12 34-34 34Zm0 0L28 20" />,
};

export function GlyphIcon({ g, size = 48, className }: { g: Glyph; size?: number; className?: string }) {
  return (
    <svg viewBox="0 0 48 48" width={size} height={size} fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false" className={className}>
      {PATHS[g]}
    </svg>
  );
}

export function Art({
  g = "moon",
  tint = "tint-1",
  className = "",
  style,
  pic,
  hints,
  alt,
  eager,
}: {
  g?: Glyph;
  tint?: string;
  className?: string;
  style?: React.CSSProperties;
  /** Dec 17: a real picture fills the box when a picture name or hints are given */
  pic?: PicName;
  hints?: (string | undefined | null)[];
  alt?: string;
  eager?: boolean;
}) {
  if (pic || (hints && hints.some(Boolean))) {
    return (
      <div className={`art art-pic ${tint} ${className}`} style={style}>
        <Pic pic={pic} hints={hints} alt={alt} eager={eager} />
      </div>
    );
  }
  return (
    <div className={`art ${tint} ${className}`} style={style} aria-hidden="true">
      <GlyphIcon g={g} />
    </div>
  );
}
