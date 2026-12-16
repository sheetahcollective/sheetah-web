// The crystal used for every rating on Sheetah, in place of stars (decided
// Dec 16: "we are using those crystal icons vs. stars for ratings").
// This is a stand-in drawing. To use the exact crystal from the App Designs,
// replace the two paths below; every rating on the site picks it up.

export function CrystalIcon({ size = 16, filled = true }: { size?: number; filled?: boolean }) {
  return (
    <svg width={size} height={size} viewBox="0 0 20 24" aria-hidden="true" focusable="false" className="crystal-svg">
      <path
        d="M10 1 16.5 7.5 15 21.5 10 23 5 21.5 3.5 7.5Z"
        fill={filled ? "currentColor" : "none"}
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinejoin="round"
      />
      <path d="M10 1v22M3.5 7.5 10 10.5l6.5-3M5 21.5 10 10.5l5 11" fill="none" stroke={filled ? "rgba(255,255,255,.55)" : "currentColor"} strokeWidth="0.9" strokeLinejoin="round" />
    </svg>
  );
}
