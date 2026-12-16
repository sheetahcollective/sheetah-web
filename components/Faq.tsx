import { JsonLd } from "@/components/JsonLd";
import { faqPage, type QA } from "@/lib/schema";

/**
 * Visible questions and answers plus FAQPage structured data. Keep each answer
 * short and complete on its own (about 40 to 60 words), because AI assistants
 * and voice answers read it out as is.
 */
export function Faq({ items, title = "Questions people ask", id = "faq" }: { items: QA[]; title?: string; id?: string }) {
  if (!items.length) return null;
  return (
    <section aria-labelledby={`${id}-h`} className="wrap section-tight" style={{ maxWidth: 760 }}>
      <JsonLd data={faqPage(items)} />
      <h2 id={`${id}-h`} className="h3">{title}</h2>
      <div className="stack" style={{ marginTop: 16 }}>
        {items.map((f) => (
          <div key={f.q}>
            <h3 className="ct">{f.q}</h3>
            <p style={{ marginTop: 6 }}>{f.a}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
