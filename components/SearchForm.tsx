import { KEYWORDS } from "@/lib/keywords";

export function SearchForm({ q = "", where = "", compact = false }: { q?: string; where?: string; compact?: boolean }) {
  return (
    <form role="search" aria-label="Search woobeing" action="/search" method="get" className="searchbar" style={compact ? { boxShadow: "none" } : undefined}>
      <label style={{ flex: "2 1 220px" }}>
        <span className="eb">What</span>
        <input
          type="text"
          name="q"
          list="woobeing-keywords"
          defaultValue={q}
          placeholder="Sound bath, reiki, tarot reading…"
          autoComplete="off"
          required
        />
      </label>
      <label style={{ flex: "1 1 180px" }}>
        <span className="eb">Where</span>
        <input type="text" name="where" defaultValue={where} placeholder="City, state or ZIP" autoComplete="postal-code" />
      </label>
      <button type="submit" className="btn btn-p">Search</button>
      <datalist id="woobeing-keywords">
        {KEYWORDS.map((k) => (
          <option key={k.slug} value={k.label} />
        ))}
      </datalist>
    </form>
  );
}
