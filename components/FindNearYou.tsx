import Link from "next/link";

/** The "find it near you" box at the end of library and journal pages. */
export function FindNearYou({ keyword, label }: { keyword?: string; label: string }) {
  const href = keyword ? `/search?q=${encodeURIComponent(keyword.replace(/-/g, " "))}` : "/search";
  return (
    <aside className="card card-pad stack" style={{ marginTop: 48 }}>
      <h2 className="ct">Find {label.toLowerCase()} near you</h2>
      <p className="small" style={{ margin: 0 }}>Search practitioners, studios and shops anywhere in the U.S.</p>
      <Link href={href} className="btn btn-p btn-sm" style={{ alignSelf: "start" }}>Search Sheetah</Link>
    </aside>
  );
}
