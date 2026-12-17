import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";
import Link from "next/link";
import { Pic } from "@/components/Pic";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { POSTS } from "@/lib/blog";

export const metadata: Metadata = pageMeta({
  title: "Journal",
  description: "Guides to sound baths, reiki, tarot, breathwork and the rest of the woo: what to expect, how to choose, and where to start.",
  path: "/blog",
});

const fmt = (d: string) => new Date(`${d}T12:00:00Z`).toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric", timeZone: "UTC" });

export default function BlogIndex() {
  return (
    <>
      <SiteHeader current="/blog" />
      <main id="main">
        <section className="sand">
          <div className="wrap section-tight">
            <p className="eb">The Sheetah journal</p>
            <h1 className="h2" style={{ marginTop: 12 }}>Guides for the curious.</h1>
            <p className="lede">What to expect, how to choose, and where to start, from sound baths to moon circles.</p>
          </div>
        </section>
        <div className="wrap section-tight">
          {POSTS.length === 0 ? (
            <p className="lede" style={{ marginTop: 0 }}>The first posts are on their way.</p>
          ) : (
            <div className="grid g3">
              {POSTS.map((p) => (
                <article key={p.slug} className="card post-card">
                  <Pic hints={[p.title, p.description]} alt="" sizes="(max-width: 700px) 100vw, 33vw" />
                  <div className="post-text">
                    <p className="eb">{fmt(p.date)} · {p.minutes} min read{p.draft ? " · Draft" : ""}</p>
                    <h2 className="ct"><Link href={`/blog/${p.slug}`}>{p.title}</Link></h2>
                    <p className="small" style={{ margin: 0 }}>{p.description}</p>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
