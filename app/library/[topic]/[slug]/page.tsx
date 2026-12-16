import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { JsonLd } from "@/components/JsonLd";
import { Byline } from "@/components/Byline";
import { DraftBanner } from "@/components/DraftBanner";
import { FindNearYou } from "@/components/FindNearYou";
import { TOPICS, answerBySlug, topicBySlug } from "@/lib/library";
import { authorById, personSchema } from "@/lib/authors";
import { breadcrumbs, faqPage, speakablePage } from "@/lib/schema";
import { absolute, SITE_URL } from "@/lib/site";
import { pageMeta } from "@/lib/seo";

type Props = { params: Promise<{ topic: string; slug: string }> };

export const dynamicParams = false;
export function generateStaticParams() {
  return TOPICS.flatMap((t) => t.answers.map((a) => ({ topic: t.topic, slug: a.slug })));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { topic, slug } = await params;
  const a = answerBySlug(topic, slug);
  if (!a) return {};
  const meta = pageMeta({ title: a.title, description: a.description, path: a.path, type: "article" });
  return a.reviewed ? meta : { ...meta, robots: { index: false, follow: false } };
}

// An answer page: the question as the title, a short answer first (the part
// voice assistants read out), then the longer explanation and sources.
export default async function AnswerPage({ params }: Props) {
  const { topic, slug } = await params;
  const t = topicBySlug(topic);
  const a = answerBySlug(topic, slug);
  if (!t || !a) notFound();
  const author = authorById(a.author);
  const reviewer = authorById(a.reviewedBy);
  const schema: object[] = [
    {
      "@context": "https://schema.org",
      "@type": "Article",
      headline: a.title,
      description: a.description,
      dateModified: a.updated,
      author: author ? personSchema(author) : { "@type": "Organization", name: "Sheetah" },
      publisher: { "@id": `${SITE_URL}/#organization` },
      mainEntityOfPage: absolute(a.path),
      about: { "@type": "Thing", name: t.title },
      keywords: a.keywords.join(", ") || undefined,
    },
    speakablePage({ path: a.path, name: a.title, description: a.description, updated: a.updated, reviewedBy: reviewer && { name: reviewer.name } }),
    breadcrumbs([["Library", "/library"], [t.title, t.path], [a.title, a.path]]),
  ];
  if (a.answer && a.title.trim().endsWith("?")) schema.push(faqPage([{ q: a.title, a: a.answer }]));
  const others = t.answers.filter((o) => o.slug !== a.slug).slice(0, 5);
  return (
    <>
      <SiteHeader current="/library" />
      {a.reviewed && <JsonLd data={schema} />}
      <main id="main" className="wrap section-tight" style={{ maxWidth: 760 }}>
        <p className="small"><Link href={t.path}>← {t.title}</Link></p>
        {!a.reviewed && <DraftBanner />}
        <article>
          <h1 className="h2" style={{ marginTop: 12 }}>{a.title}</h1>
          <Byline author={a.author} reviewedBy={a.reviewedBy} updated={a.updated} />
          {a.answer && <p className="lede answer" style={{ marginTop: 16 }}>{a.answer}</p>}
          <div className="prose" dangerouslySetInnerHTML={{ __html: a.html }} />
        </article>
        {others.length > 0 && (
          <section aria-labelledby="more-h" style={{ marginTop: 40 }}>
            <h2 id="more-h" className="ct">More about {t.title.toLowerCase()}</h2>
            <ul className="ls" style={{ marginTop: 12 }}>
              {others.map((o) => (
                <li key={o.slug}><Link href={o.path}>{o.title}</Link></li>
              ))}
            </ul>
          </section>
        )}
        <FindNearYou keyword={a.search || t.search} label={t.title} />
      </main>
      <SiteFooter />
    </>
  );
}
