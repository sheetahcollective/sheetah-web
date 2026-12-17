import { SiteHeader } from "./SiteHeader";
import { SiteFooter } from "./SiteFooter";

/**
 * Legal pages in the app designs' layout: the important thing first, then one
 * row per topic. Row wording stays empty until a lawyer has read it; only the
 * text already written for the site is shown.
 */
export function LegalPage({
  eyebrow,
  title,
  em,
  lede,
  rows,
  children,
}: {
  eyebrow: string;
  title: string;
  em: string;
  lede: React.ReactNode;
  rows: string[];
  children?: React.ReactNode;
}) {
  return (
    <>
      <SiteHeader />
      <main id="main" className="wrap section-tight" style={{ maxWidth: 820 }}>
        <p className="pending">Placeholder pending legal review · Dec 17, 2026</p>
        <p className="eb" style={{ marginTop: 24 }}>{eyebrow}</p>
        <h1 className="h2" style={{ marginTop: 12 }}>
          {title} <em>{em}</em>
        </h1>
        <p className="lede">{lede}</p>
        {children}
        <ul className="legal-rows">
          {rows.map((r) => (
            <li key={r}>
              <h2>{r}</h2>
              <p>Wording to come, once a lawyer has read it.</p>
            </li>
          ))}
        </ul>
        <p className="notice" style={{ marginTop: 32 }}>Placeholder: this page needs its real text before launch.</p>
      </main>
      <SiteFooter />
    </>
  );
}
