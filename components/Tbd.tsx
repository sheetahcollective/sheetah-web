import { DECISIONS, type DecisionKey } from "@/lib/decisions";

/** Shows a settled decision's value, or a yellow "[… to decide]" mark. */
export function Tbd({ k, children }: { k: DecisionKey; children?: React.ReactNode }) {
  const d = DECISIONS[k];
  if (d.value) return <>{d.value}</>;
  return (
    <span className="tbd" title={`Open decision: ${d.label} (${d.options})`}>
      [{children ?? d.label.toLowerCase()}, to decide]
    </span>
  );
}
