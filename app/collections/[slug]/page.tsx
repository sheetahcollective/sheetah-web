import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { SampleNotice } from "@/components/SampleNotice";
import { Art } from "@/components/Art";
import { COLLECTIONS, collectionBySlug } from "@/lib/sample/collections";
import { pageMeta } from "@/lib/seo";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export function generateStaticParams() {
  return COLLECTIONS.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const c = collectionBySlug((await params).slug);
  if (!c) return {};
  // Sample collections stay out of search engines.
  return { ...pageMeta({ title: c.title.replace(/\.$/, ""), description: c.line, path: `/collections/${c.slug}` }), robots: { index: false, follow: true } };
}

export default async function CollectionPage({ params }: Props) {
  const c = collectionBySlug((await params).slug);
  if (!c) notFound();
  const [first, ...rest] = c.title.replace(/\.$/, "").split(" ");
  return (
    <>
      <SampleNotice>This collection and the businesses in it are samples I made up for the preview.</SampleNotice>
      <SiteHeader current="/collections" />
      <main id="main" className="wrap section-tight" style={{ maxWidth: 820 }}>
        <p className="small"><Link href="/collections">← All collections</Link></p>
        <p className="eb" style={{ marginTop: 24 }}>Collection · {c.partners.length} partners</p>
        <h1 className="h2" style={{ marginTop: 12 }}>
          {first} <em>{rest.join(" ")}.</em>
        </h1>
        <p className="lede">{c.intro}</p>
        <ul className="rows" style={{ marginTop: 32 }}>
          {c.partners.map((p) => (
            <li key={p.name}>
              <Link href={`/search?q=${encodeURIComponent(p.q)}`} className="row-item">
                <Art g={p.glyph} tint={p.tint} className="thumb" hints={[p.q, p.line, p.kind]} />
                <div style={{ minWidth: 0 }}>
                  <p className="t">{p.name}</p>
                  <p className="s">{p.kind} · {p.line} · {p.mi} mi</p>
                </div>
                <span className="arrow" aria-hidden="true">→</span>
              </Link>
            </li>
          ))}
        </ul>
        <Link href="/ask" className="ask-bar">
          <span>None of these? <em>Tell me.</em></span>
          <span aria-hidden="true">→</span>
        </Link>
      </main>
      <SiteFooter />
    </>
  );
}
