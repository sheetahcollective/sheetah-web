"use client";

import { useState } from "react";
import { PIC_ALT, artSrc, picFor, picSrc, picSrcSet, type Pic as PicName } from "@/lib/images";

/**
 * A photo for an image spot. Pass a picture name, or hints (a keyword slug, a name, a line)
 * and the best match is chosen. Fills its box: size it with className/style.
 * Falls back to the matching illustration if the photo can't load.
 */
export function Pic({
  pic,
  hints = [],
  alt,
  className = "",
  style,
  eager = false,
  sizes = "(max-width: 700px) 100vw, 33vw",
}: {
  pic?: PicName;
  hints?: (string | undefined | null)[];
  alt?: string;
  className?: string;
  style?: React.CSSProperties;
  eager?: boolean;
  sizes?: string;
}) {
  const p = pic ?? picFor(...hints);
  const [failed, setFailed] = useState(false);
  const sz = eager ? "(max-width: 700px) 100vw, 1200px" : sizes;
  return (
    // eslint-disable-next-line @next/next/no-img-element -- Pexels already resizes and compresses
    <img
      src={failed ? artSrc(p) : picSrc(p)}
      srcSet={failed ? undefined : picSrcSet(p)}
      sizes={failed ? undefined : sz}
      alt={alt ?? PIC_ALT[p]}
      className={`pic ${className}`}
      style={style}
      width={1200}
      height={900}
      loading={eager ? "eager" : "lazy"}
      decoding="async"
      onError={() => setFailed(true)}
    />
  );
}
