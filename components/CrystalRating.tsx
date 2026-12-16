import { CrystalIcon } from "./CrystalIcon";

/**
 * Shows a rating as crystals out of 5. Never stars.
 * The data-* attributes carry the numbers, so review markup for search and
 * AI answers can read them from one place.
 */
export function CrystalRating({
  value,
  count,
  size = 14,
  showValue = true,
}: {
  value: number;
  count?: number;
  size?: number;
  showValue?: boolean;
}) {
  const v = Math.max(0, Math.min(5, value));
  const label = `Rated ${v.toFixed(1)} out of 5 crystals${count ? `, from ${count} rating${count === 1 ? "" : "s"}` : ""}`;
  return (
    <span className="crystals" data-rating-value={v} data-rating-count={count} data-best-rating={5}>
      <span role="img" aria-label={label} className="crystal-row">
        {[0, 1, 2, 3, 4].map((i) => {
          const fill = Math.max(0, Math.min(1, v - i));
          return (
            <span key={i} className="crystal" style={{ width: size * 0.84, height: size }}>
              <CrystalIcon size={size} filled={false} />
              {fill > 0 && (
                <span className="crystal-fill" style={{ width: `${fill * 100}%` }}>
                  <CrystalIcon size={size} />
                </span>
              )}
            </span>
          );
        })}
      </span>
      {showValue && (
        <span className="crystal-text" aria-hidden="true">
          {v.toFixed(1)}
          {count ? ` (${count})` : ""}
        </span>
      )}
    </span>
  );
}
