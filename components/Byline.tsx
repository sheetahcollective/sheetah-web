import { authorById } from "@/lib/authors";
import { fmtDate } from "@/lib/library";

/** "By Mary Abraham · Reviewed by … · Last updated …", shown under a title. */
export function Byline({ author, reviewedBy, updated }: { author?: string; reviewedBy?: string; updated?: string }) {
  const a = authorById(author);
  const r = authorById(reviewedBy);
  const parts = [
    a ? `By ${a.name}` : author ? `By ${author}` : null,
    r ? `Reviewed by ${r.name}, ${r.role}` : null,
    updated ? `Last updated ${fmtDate(updated)}` : null,
  ].filter(Boolean);
  if (!parts.length) return null;
  return <p className="small" style={{ marginTop: 8 }}>{parts.join(" · ")}</p>;
}
