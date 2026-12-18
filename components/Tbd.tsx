import { DECISIONS, type DecisionKey } from "@/lib/decisions";

/** Shows a settled decision's value, or a yellow "[… to decide]" mark.
 *  The tooltip names the decision only: options and old prices stay out of
 *  anything a visitor (or a screen reader) can reach. */
export function Tbd({ k, children }: { k: DecisionKey; children?: React.ReactNode }) {
  const d = DECISIONS[k];
  if (d.value) return <>{d.value}</>;
  return (
    <span className="tbd" title={`Still to decide: ${d.label}`}>
      [{children ?? d.label.toLowerCase()}, to decide]
    </span>
  );
}
