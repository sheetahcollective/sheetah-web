import type { Metadata } from "next";
import Link from "next/link";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { JsonLd } from "@/components/JsonLd";
import { GLOSSARY, GLOSSARY_REVIEWED } from "@/lib/glossary";
import { DraftBanner } from "@/components/DraftBanner";
import { breadcrumbs } from "@/lib/schema";
import { absolute } from "@/lib/site";
import { pageMeta } from "@/lib/seo";
import { topicBySlug } from "@/lib/library";

const meta = pageMeta({
  title: "Woobeing glossary, A to Z",
  description: "What reiki, sound baths, tarot, chakras, moon circles and other woobeing words mean, in plain language.",
  path: "/glossary",
});
export const metadata: Metadata = GLOSSARY_REVIEWED ? meta : { ...meta, robots: { index: false, follow: false } };

const sorted = [...GLOSSARY].sort((a, b) => a.term.localeCompare(b.term));
const letters = [...new Set(sorted.map((t) => t.term[0].toUpperCase()))];

export default function Glossary() {
  const schema = [
    {
      "@context": "https://schema.org",
      "@type": "DefinedTermSet",
      "@id": absolute("/glossary"),
      name: "Woobeing glossary",
      url: absolute("/glossary"),
      hasDefinedTerm: sorted.map((t) => ({
        "@type": "DefinedTerm",
        "@id": absolute(`/glossary#${t.slug}`),
        name: t.term,
        description: t.definition,
        inDefinedTermSet: absolute("/glossary"),
      })),
    },
    breadcrumbs([["Glossary", "/glossary"]]),
  ];
  return (
    <>
      <SiteHeader current="/glossary" />
      {GLOSSARY_REVIEWED && <JsonLd data={schema} />}
      <main id="main" className="wrap section-tight" style={{ maxWidth: 760 }}>
        {!GLOSSARY_REVIEWED && <DraftBanner />}
        <p className="eb">Woobeing glossary</p>
        <h1 className="h2" style={{ marginTop: 12 }}>Woobeing words, A to Z</h1>
        <p className="lede">What the words mean, in plain language. These practices can complement medical and mental health care, but they don&apos;t replace it.</p>
        <nav aria-label="Letters" className="chips" style={{ margin: "24px 0" }}>
          {letters.map((l) => (
            <a key={l} className="chip" href={`#letter-${l}`}>{l}</a>
          ))}
        </nav>
        {letters.map((l) => (
          <section key={l} aria-labelledby={`letter-${l}`} style={{ marginTop: 32 }}>
            <h2 id={`letter-${l}`} className="h3">{l}</h2>
            <dl className="stack" style={{ marginTop: 12 }}>
              {sorted.filter((t) => t.term[0].toUpperCase() === l).map((t) => {
                const topic = t.library ? topicBySlug(t.library) : undefined;
                return (
                  <div key={t.slug} id={t.slug}>
                    <dt className="ct">{t.term}</dt>
                    <dd style={{ margin: "6px 0 0" }}>
                      {t.definition}{" "}
                      {topic && <Link href={topic.path}>Read more</Link>}
                      {topic && t.search && " · "}
                      {t.search && <Link href={`/search?q=${encodeURIComponent(t.search.replace(/-/g, " "))}`}>Find it near you</Link>}
                    </dd>
                  </div>
                );
              })}
            </dl>
          </section>
        ))}
      </main>
      <SiteFooter />
    </>
  );
}
