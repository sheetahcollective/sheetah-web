// The crystal used for every rating on Sheetah, in place of stars (decided
// Dec 16: "we are using those crystal icons vs. stars for ratings").
// Drawn as the App Designs v1 describe it: a brilliant cut in Lumen line over a
// white fill. An empty crystal is the same drawing at 34% (set in CSS).
// Still a stand-in until Mary's final crystal icon arrives; replace the paths
// below and every rating on the site picks it up.

export function CrystalIcon({ size = 16, filled = true }: { size?: number; filled?: boolean }) {
  // Dec 17: Mary asked for more blue lines so the crystal looks dimensional,
  // like the review screen in App Designs v1-15: crown facets running down to
  // the girdle, pavilion facets meeting at the point, and a light blue tint
  // on the top so it reads as cut glass, not a flat outline.
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true" focusable="false" className="crystal-svg" data-filled={filled || undefined}>
      <path d="M7 3h10l5 6-10 13L2 9Z" fill="#fff" />
      <path d="M7 3 9.5 9 12 3Z M12 3l2.5 6L17 3Z" fill="currentColor" fillOpacity=".18" />
      <path d="M2 9h4l6 13Z M14.5 9H18l-6 13Z" fill="currentColor" fillOpacity=".14" />
      <path d="M2 9h20 M7 3 9.5 9 12 3 14.5 9 17 3 M6 9l6 13 M9.5 9 12 22 M14.5 9 12 22 M18 9l-6 13" fill="none" stroke="currentColor" strokeWidth="1.1" strokeLinejoin="round" strokeLinecap="round" />
      <path d="M7 3h10l5 6-10 13L2 9Z" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
    </svg>
  );
}
