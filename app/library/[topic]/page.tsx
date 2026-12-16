import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { JsonLd } from "@/components/JsonLd";
import { Byline } from "@/components/Byline";
import { DraftBanner } from "@/components/DraftBanner";
import { FindNearYou } from "@/components/FindNearYou";
import { TOPICS, topicBySlug } from "@/lib/library";
import { authorById } from "@/lib/authors";
import { breadcrumbs, speakablePage } from "@/lib/schema";
import { absolute } from "@/lib/site";
import { pageMeta } from "@/lib/seo";

type Props = { params: Promise<{ topic: string }> };

export const dynamicParams = false;
export function generateStaticParams() {
  return TOPICS.map((t) => ({ topic: t.topic }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const t = topicBySlug((await params).topic);
  if (!t) return {};
  const meta = pageMeta({ title: t.title, description: t.description, path: t.path, type: "article" });
  return t.reviewed ? meta : { ...meta, robots: { index: false, follow: false } };
}

export default async function TopicHub({ params }: Props) {
  const t = topicBySlug((await params).topic);
  if (!t) notFound();
  const reviewer = authorById(t.reviewedBy);
  const schema = [
    speakablePage({ path: t.path, name: t.title, description: t.description, updated: t.updated, reviewedBy: reviewer && { name: reviewer.name } }),
    breadcrumbs([["Library", "/library"], [t.title, t.path]]),
    {
      "@context": "https://schema.org",
      "@type": "ItemList",
      name: `${t.title}: questions`,
      itemListElement: t.answers.map((a, i) => ({ "@type": "ListItem", position: i + 1, name: a.title, url: absolute(a.path) })),
    },
  ];
  return (
    <>
      <SiteHeader current="/library" />
      {t.reviewed && <JsonLd data={schema} />}
      <main id="main" className="wrap section-tight" style={{ maxWidth: 760 }}>
        <p className="small"><Link href="/library">← The woobeing library</Link></p>
        {!t.reviewed && <DraftBanner />}
        <article>
          <h1 className="h2" style={{ marginTop: 12 }}>{t.title}</h1>
          <Byline author={t.author} reviewedBy={t.reviewedBy} updated={t.updated} />
          {t.answer && <p className="lede answer" style={{ marginTop: 16 }}>{t.answer}</p>}
          <div className="prose" dangerouslySetInnerHTML={{ __html: t.html }} />
        </article>
        {t.answers.length > 0 && (
          <section aria-labelledby="qs-h" style={{ marginTop: 40 }}>
            <h2 id="qs-h" className="h3">Questions about {t.title.toLowerCase()}</h2>
            <ul className="ls" style={{ marginTop: 16 }}>
              {t.answers.map((a) => (
                <li key={a.slug}><Link href={a.path}>{a.title}</Link></li>
              ))}
            </ul>
          </section>
        )}
        <FindNearYou keyword={t.search} label={t.title} />
      </main>
      <SiteFooter />
    </>
  );
}

