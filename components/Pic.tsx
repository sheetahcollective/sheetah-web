import { PIC_ALT, picFor, picSrc, type Pic as PicName } from "@/lib/images";

/**
 * A picture in place of the old blank "Photo" boxes. Pass a picture name, or hints
 * (a keyword slug, a name, a line) and the best match is chosen.
 * Fills its box: give it a size or aspect ratio with className/style.
 */
export function Pic({
  pic,
  hints = [],
  alt,
  className = "",
  style,
  eager = false,
}: {
  pic?: PicName;
  hints?: (string | undefined | null)[];
  alt?: string;
  className?: string;
  style?: React.CSSProperties;
  eager?: boolean;
}) {
  const p = pic ?? picFor(...hints);
  return (
    // eslint-disable-next-line @next/next/no-img-element -- small vector art, no resizing needed
    <img
      src={picSrc(p)}
      alt={alt ?? PIC_ALT[p]}
      className={`pic ${className}`}
      style={style}
      width={1200}
      height={900}
      loading={eager ? "eager" : "lazy"}
      decoding="async"
    />
  );
}
