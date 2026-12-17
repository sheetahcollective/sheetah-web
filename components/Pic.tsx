"use client";

import { useEffect, useRef, useState } from "react";
import { PIC_ALT, artSrc, picDirect, picFor, picSrc, picSrcSet, type Pic as PicName } from "@/lib/images";

/**
 * A photo for an image spot. Pass a picture name, or hints (a keyword slug, a name, a line)
 * and the best match is chosen. Fills its box: size it with className/style.
 * If the site's image service fails it tries Pexels directly, then the matching illustration.
 */
export function Pic({
  pic,
  hints = [],
  alt,
  className = "",
  style,
  eager = false,
  sizes,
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
  // 0 = through the site, 1 = straight from Pexels, 2 = illustration
  const [stage, setStage] = useState(0);
  const ref = useRef<HTMLImageElement>(null);
  // A photo that failed before the page came alive never fires onError, so check once on mount
  useEffect(() => {
    const img = ref.current;
    if (img && img.complete && img.naturalWidth === 0) setStage((s) => Math.min(s + 1, 2));
  }, [stage]);
  const sz = sizes ?? (eager ? "(max-width: 700px) 100vw, 1200px" : "(max-width: 700px) 100vw, 33vw");
  return (
    // eslint-disable-next-line @next/next/no-img-element -- Pexels already resizes and compresses
    <img
      ref={ref}
      src={stage === 0 ? picSrc(p) : stage === 1 ? picDirect(p) : artSrc(p)}
      srcSet={stage === 0 ? picSrcSet(p) : undefined}
      sizes={stage === 0 ? sz : undefined}
      alt={alt ?? PIC_ALT[p]}
      className={`pic ${className}`}
      style={style}
      width={1200}
      height={900}
      loading={eager ? "eager" : "lazy"}
      decoding="async"
      onError={() => setStage((s) => Math.min(s + 1, 2))}
    />
  );
}
