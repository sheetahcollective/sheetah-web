/** Shown on library pages that Mary hasn't approved yet. */
export function DraftBanner() {
  return (
    <div className="card card-pad" role="note" style={{ background: "#FFF8DC", borderColor: "#E8D48A", margin: "16px 0" }}>
      <strong>Draft for Mary&apos;s review.</strong> This page is hidden from search engines until it&apos;s approved.
    </div>
  );
}
