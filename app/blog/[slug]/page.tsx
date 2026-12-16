import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { JsonLd } from "@/components/JsonLd";
import { POSTS, postBySlug } from "@/lib/blog";
import { absolute, SITE_URL } from "@/lib/site";
import { pageMeta } from "@/lib/seo";
import { Byline } from "@/components/Byline";
import { authorById, personSchema } from "@/lib/authors";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export function generateStaticParams() {
  return POSTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const post = postBySlug((await params).slug);
  if (!post) return {};
  const url = `/blog/${post.slug}`;
  const base = pageMeta({ title: post.title, description: post.description, path: url, type: "article" });
  return {
    ...base,
    keywords: post.keywords,
    authors: [{ name: post.author }],
    openGraph: { ...base.openGraph, type: "article", publishedTime: post.date, modifiedTime: post.updated ?? post.date },
  };
}

const fmt = (d: string) => new Date(`${d}T12:00:00Z`).toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric", timeZone: "UTC" });

export default async function BlogPost({ params }: Props) {
  const post = postBySlug((await params).slug);
  if (!post) notFound();
  const url = absolute(`/blog/${post.slug}`);
  const schema: object[] = [
    {
      "@context": "https://schema.org",
      "@type": "Article",
      headline: post.title,
      description: post.description,
      datePublished: post.date,
      dateModified: post.updated ?? post.date,
      author: authorById(post.author) ? personSchema(authorById(post.author)!) : { "@type": "Organization", name: post.author },
      publisher: { "@id": `${SITE_URL}/#organization` },
      mainEntityOfPage: url,
      image: absolute("/opengraph-image"),
      keywords: post.keywords.join(", ") || undefined,
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Journal", item: absolute("/blog") },
        { "@type": "ListItem", position: 2, name: post.title, item: url },
      ],
    },
  ];
  if (post.faqs.length) {
    schema.push({
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: post.faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
    });
  }
  return (
    <>
      <SiteHeader current="/blog" />
      <JsonLd data={schema} />
      <main id="main" className="wrap section-tight" style={{ maxWidth: 760 }}>
        <p className="small"><Link href="/blog">← The journal</Link></p>
        <article>
          <p className="eb">{fmt(post.date)} · {post.minutes} min read</p>
          <h1 className="h2" style={{ marginTop: 12 }}>{post.title}</h1>
          <Byline author={post.author} reviewedBy={post.reviewedBy} updated={post.updated ?? post.date} />
          <div className="prose" dangerouslySetInnerHTML={{ __html: post.html }} />
        </article>
        <aside className="card card-pad stack" style={{ marginTop: 48 }}>
          <h2 className="ct">Find it near you</h2>
          <p className="small" style={{ margin: 0 }}>Search practitioners, studios and shops anywhere in the U.S.</p>
          <Link href="/search" className="btn btn-p btn-sm" style={{ alignSelf: "start" }}>Search Sheetah</Link>
        </aside>
      </main>
      <SiteFooter />
    </>
  );
}
