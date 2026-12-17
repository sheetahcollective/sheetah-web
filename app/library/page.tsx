import type { Metadata } from "next";
import Link from "next/link";
import { Pic } from "@/components/Pic";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { JsonLd } from "@/components/JsonLd";
import { TOPICS } from "@/lib/library";
import { breadcrumbs } from "@/lib/schema";
import { pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta({
  title: "The woobeing library",
  description: "Plain answers about sound baths, reiki, crystals, tarot, breathwork and more: what they are, what to expect and how to find them near you.",
  path: "/library",
});

export default function LibraryIndex() {
  return (
    <>
      <SiteHeader current="/library" />
      <JsonLd data={breadcrumbs([["Library", "/library"]])} />
      <main id="main" className="wrap section-tight" style={{ maxWidth: 860 }}>
        <p className="eb">The woobeing library</p>
        <h1 className="h2" style={{ marginTop: 12 }}>What is it, and where do I find it?</h1>
        <p className="lede">
          Plain answers about the practices on Sheetah. Every page says who wrote it, when it was last checked and where the facts come from.
          These practices can complement medical and mental health care, but they don&apos;t replace it.
        </p>
        {TOPICS.length === 0 ? (
          <p>The first topics are on their way.</p>
        ) : (
          <ul className="ls thumb-list" style={{ marginTop: 32 }}>
            {TOPICS.map((t) => (
              <li key={t.topic}>
                <Link href={t.path}>
                  <Pic hints={[t.topic, t.title]} alt="" sizes="64px" />
                  <span className="tl">
                    {t.title}
                    <span className="small">{t.reviewed ? t.description : "Draft"}</span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        )}
        <p style={{ marginTop: 32 }}>
          Looking for a word? Try the <Link href="/glossary">woobeing glossary</Link>.
        </p>
      </main>
      <SiteFooter />
    </>
  );
}
