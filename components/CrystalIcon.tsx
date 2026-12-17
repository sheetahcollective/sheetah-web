// The crystal used for every rating on Sheetah, in place of stars (decided
// Dec 16: "we are using those crystal icons vs. stars for ratings").
// Drawn as the App Designs v1 describe it: a brilliant cut in Lumen line over a
// white fill. An empty crystal is the same drawing at 34% (set in CSS).
// Still a stand-in until Mary's final crystal icon arrives; replace the paths
// below and every rating on the site picks it up.

export function CrystalIcon({ size = 16, filled = true }: { size?: number; filled?: boolean }) {
  const detailed = size >= 22;
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true" focusable="false" className="crystal-svg" data-filled={filled || undefined}>
      {/* table, crown, girdle and pavilion */}
      <path d="M7 3h10l5 6-10 13L2 9Z" fill="#fff" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
      <path d="M2 9h20M7 3l-2 6 7 13M17 3l2 6-7 13" fill="none" stroke="currentColor" strokeWidth="1.1" strokeLinejoin="round" />
      {detailed && <path d="M10 3 8.5 9 12 22M14 3l1.5 6L12 22M5 9l3.5-6M19 9l-3.5-6" fill="none" stroke="currentColor" strokeWidth=".7" strokeLinejoin="round" />}
    </svg>
  );
}
