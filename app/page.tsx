import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { SampleNotice } from "@/components/SampleNotice";
import { SearchForm } from "@/components/SearchForm";
import { PreviewForm } from "@/components/PreviewForm";
import { Tbd } from "@/components/Tbd";
import { keywordBySlug, POPULAR } from "@/lib/keywords";
import { Faq } from "@/components/Faq";
import { HOME_FAQ } from "@/lib/faqs";
import { Art, GlyphIcon, type Glyph } from "@/components/Art";
import { EventCard } from "@/components/events/EventCard";
import { upcomingEvents } from "@/lib/events";
import { COLLECTIONS as ALL_COLLECTIONS } from "@/lib/sample/collections";

const WANDER = [
  {
    title: "People",
    line: "Practitioners who do something for you.",
    links: ["reiki", "sound-healing", "tarot-reading", "massage", "breathwork"],
    tint: "tint-1",
    g: "sun" as Glyph,
  },
  {
    title: "Places",
    line: "Studios, circles and somewhere to be.",
    links: ["sound-bath", "moon-circle", "yoga", "cacao-ceremony", "wellness-retreat"],
    tint: "tint-2",
    g: "moon" as Glyph,
  },
  {
    title: "Shops",
    line: "Crystals, herbs and the people behind the counter.",
    links: ["crystal-shop", "metaphysical-shop", "herb-shop", "herbalist", "aromatherapy"],
    tint: "tint-3",
    g: "star" as Glyph,
  },
];


export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

export default function Home() {
  const thisWeek = upcomingEvents().filter((e) => !e.cancelled).slice(0, 4);
  return (
    <>
      <SampleNotice>
        This is a preview. The search results, collections, free things and matches on this page are samples I made up.
      </SampleNotice>
      <SiteHeader />
      <main id="main">
        {/* Hero and search */}
        <section aria-labelledby="hero-h" className="wrap section grid g2" style={{ gap: 64, alignItems: "center" }}>
          <div style={{ minWidth: 0 }}>
            <p className="eb" style={{ marginBottom: 24 }}>Search anywhere in the U.S. · free, always</p>
            <h1 id="hero-h" className="h1">
              Every bit of woo nearby, <em>in one search.</em>
            </h1>
            <p className="lede">
              Sound baths, reiki, tarot, moon circles, crystals, and the people who make them. Search it like you&apos;d search
              anything, or tell me how you feel and I&apos;ll pick for you.
            </p>
            <div style={{ marginTop: 40 }}>
              <SearchForm />
            </div>
            <div className="chips" style={{ marginTop: 24 }}>
              <span className="small" style={{ fontWeight: 600, marginRight: 4 }}>Popular</span>
              {POPULAR.map((slug) => {
                const k = keywordBySlug(slug)!;
                return (
                  <Link key={slug} href={`/search?q=${encodeURIComponent(k.label)}`} className="chip">
                    {k.label}
                  </Link>
                );
              })}
            </div>
            <Link href="/ask" className="row" style={{ marginTop: 32, textDecoration: "none", color: "var(--ink)" }}>
              <Image src="/brand/eye.png" alt="" width={26} height={28} />
              <span style={{ fontFamily: "var(--serif)", fontStyle: "italic", fontSize: 20 }}>Not sure what to type? <em style={{ color: "var(--pink)", whiteSpace: "nowrap" }}>Just tell me.&nbsp;<span aria-hidden="true" style={{ color: "var(--berry)", fontStyle: "normal" }}>→</span></em></span>
            </Link>
          </div>

          <div aria-label="Sample search results" className="card" style={{ boxShadow: "0 14px 40px rgba(11,8,38,.18)", overflow: "hidden", minWidth: 0 }}>
            <div style={{ padding: "24px 24px 8px" }}>
              <p className="eb">Sample · you searched sound bath</p>
              <p className="small" style={{ margin: "8px 0 0" }}>Ranked by fit, never by who paid.</p>
            </div>
            {[
              { kind: "Studio · evenings", name: "Slow Tide Sound Room", line: "Sound bath for sleep · 6 mi", tint: "tint-1", g: "wave" as Glyph },
              { kind: "Practitioner · one-to-one", name: "Hollow Oak Studio", line: "Sound healing · 4 mi", tint: "tint-2", g: "moon" as Glyph },
              { kind: "Shop · workshops", name: "Lantern & Moth", line: "Crystal bowls and readings · 6 mi", tint: "tint-3", g: "eye" as Glyph },
            ].map((r) => (
              <div key={r.name} className="result" style={{ borderTop: "1px solid var(--line)" }}>
                <Art g={r.g} tint={r.tint} style={{ aspectRatio: "1", borderRadius: 12 }} />
                <div style={{ minWidth: 0 }}>
                  <p className="eb" style={{ fontSize: 9.5 }}>{r.kind}</p>
                  <p className="ct">{r.name}</p>
                  <p className="small" style={{ margin: 0 }}>{r.line}</p>
                </div>
                <span className="badge badge-sample">Sample</span>
              </div>
            ))}
            <p className="small" style={{ margin: 0, padding: "16px 24px 24px", borderTop: "1px solid var(--line)" }}>
              Real results arrive once the search provider is switched on.
            </p>
          </div>
        </section>

        {/* Free this month: the page's one lime moment */}
        <section aria-labelledby="free-h" className="wrap" style={{ paddingBottom: 8 }}>
          <Link href="/free" className="lime-card" style={{ textDecoration: "none" }}>
            <p className="eb">Free this month · sample</p>
            <h2 id="free-h" className="ct">Shops near you are giving something away.</h2>
            <p style={{ margin: 0, fontSize: 14.5 }}>
              A candle, a tarot pull, a cup of cacao. <Tbd k="giveaways">monthly free things</Tbd>
            </p>
            <span style={{ fontWeight: 600, marginTop: 4 }}>See what&apos;s on offer →</span>
          </Link>
        </section>

        {/* Have a wander */}
        <section id="wander" aria-labelledby="wander-h">
          <div className="wrap section">
            <p className="eb">Curated by hand, never bought</p>
            <h2 id="wander-h" className="h2" style={{ marginTop: 12 }}>
              Have a wander, <em>then.</em>
            </h2>
            {thisWeek.length > 0 && (
              <div style={{ marginTop: 40 }}>
                <div className="row between" style={{ alignItems: "end" }}>
                  <h3 className="h3">This week</h3>
                  <Link href="/events" className="btn btn-t">Everything that&apos;s on</Link>
                </div>
                <ul className="ls event-list" style={{ marginTop: 8 }}>
                  {thisWeek.map((e) => (
                    <EventCard key={e.id} e={e} />
                  ))}
                </ul>
              </div>
            )}
            <div className="grid g3" style={{ marginTop: 48 }}>
              {WANDER.map((w) => (
                <div key={w.title} className="card card-pad stack" style={{ gap: 16 }}>
                  <Art g={w.g} tint={w.tint} style={{ borderRadius: 12, aspectRatio: "16 / 7" }} />
                  <h3 className="h3">{w.title}</h3>
                  <p className="small" style={{ margin: 0 }}>{w.line}</p>
                  <ul className="ls">
                    {w.links.map((slug) => {
                      const k = keywordBySlug(slug)!;
                      return (
                        <li key={slug}>
                          <Link href={`/search?q=${encodeURIComponent(k.label)}`}>{k.label}</Link>
                        </li>
                      );
                    })}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Ask Sheetah */}
        <section id="ask" aria-labelledby="ask-h" className="dark starfield">
          <div className="wrap section grid" style={{ gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 380px), 1fr))", gap: 64, alignItems: "center" }}>
            <figure className="ask-figure" style={{ position: "static" }}>
              <Image
                src="/brand/sheetah.jpg"
                alt="Sheetah, a cheetah in a jewelled turban, looking straight at you"
                width={620}
                height={930}
                style={{ width: "100%", height: "auto", maxHeight: 640, objectFit: "cover", objectPosition: "top" }}
              />
            </figure>
            <div style={{ minWidth: 0 }}>
              <p className="eb" style={{ marginBottom: 16 }}>Ask Sheetah · starting in Michigan</p>
              <h2 id="ask-h" className="h2">
                Alright, babe. <em>What do you need?</em>
              </h2>
              <p className="lede">
                You don&apos;t have to know what it&apos;s called. Tell me how you feel, and I&apos;ll match you with somebody nearby, and
                tell you why. If nothing fits, I&apos;ll say so. I&apos;d rather send you nothing than send you something wrong.
              </p>
              <div className="card card-pad stack" style={{ marginTop: 32, color: "var(--ink)", gap: 6 }}>
                <div className="row between">
                  <p className="match-rate" style={{ margin: 0 }}>92% match rate</p>
                  <span className="badge badge-sample">Sample</span>
                </div>
                <p className="ct" style={{ fontSize: 25 }}>Slow Tide Sound Room</p>
                <p className="small" style={{ margin: 0 }}>Restorative sound · 6 mi · Thursday 7pm</p>
                <p className="why-quote" style={{ marginTop: 8 }}>
                  “You said you can&apos;t switch off after work. They keep evening slots for people coming straight from the office.”
                </p>
              </div>
              <div className="row" style={{ marginTop: 32 }}>
                <Link href="/ask" className="btn btn-c">Ask me</Link>
                <span className="form-note" style={{ margin: 0 }}>Not a crisis service or a doctor. If you need one of those, I&apos;ll say so.</span>
              </div>
            </div>
          </div>
        </section>

        {/* Collections (Michigan first) */}
        <section aria-labelledby="coll-h" className="sand">
          <div className="wrap section">
            <div className="row between" style={{ alignItems: "end" }}>
              <div>
                <p className="eb">All hand-built, all mine · Michigan</p>
                <h2 id="coll-h" className="h2" style={{ marginTop: 12 }}>
                  {ALL_COLLECTIONS.length} ways in. <em>No algorithm sorted these.</em>
                </h2>
              </div>
              <Link href="/collections" className="btn btn-s">All collections</Link>
            </div>
            <div className="tiles" style={{ marginTop: 40 }}>
              {ALL_COLLECTIONS.map((c) => (
                <Link key={c.slug} href={`/collections/${c.slug}`} className={`tile ${c.tile}`}>
                  <GlyphIcon g={c.glyph} size={28} className="glyph" />
                  <strong>{c.title}</strong>
                  <span>{c.partners.length} partners · sample</span>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* Membership */}
        <section id="membership" aria-labelledby="mem-h">
          <div className="wrap section grid g2" style={{ gap: 48, alignItems: "start" }}>
            <div>
              <p className="eb">Membership</p>
              <h2 id="mem-h" className="h2" style={{ marginTop: 12 }}>
                Free for everyone. <em>Really.</em>
              </h2>
              <p className="lede">
                Searching, asking me and saving your favorites cost nothing. Make a free account and I&apos;ll remember what you&apos;re
                into.
              </p>
            </div>
            <div className="grid" style={{ gap: 16 }}>
              <div className="card card-pad stack">
                <div className="row between">
                  <h3 className="h3">Free</h3>
                  <span className="ct">$0</span>
                </div>
                <ul className="tick">
                  <li>Search everything, anywhere in the U.S.</li>
                  <li>Ask me, and get a reason for every match</li>
                  <li>Save your Woobeing Warriors in one place</li>
                  <li>Points and a free gift from a local shop each month <Tbd k="giveaways">not decided yet</Tbd></li>
                </ul>
                <Link href="/member/welcome" className="btn btn-p" style={{ alignSelf: "start", marginTop: 8 }}>See the dashboard</Link>
              </div>
              <div className="card card-pad stack" style={{ borderStyle: "dashed" }}>
                <h3 className="ct">A paid member plan?</h3>
                <p className="small" style={{ margin: 0 }}>
                  <Tbd k="memberPlan">whether there is a paid plan, and its price</Tbd>. Member prices on events:{" "}
                  <Tbd k="memberDiscount">member discount</Tbd>.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Partners */}
        <section id="partners" aria-labelledby="part-h" className="dark">
          <div className="wrap section">
            <p className="eb">For partners · practitioners, shops, studios, makers</p>
            <h2 id="part-h" className="h2" style={{ marginTop: 12, maxWidth: 820 }}>
              Made something? <em>Let the right people find you.</em>
            </h2>
            <p className="lede">
              Your listing is free. I take a cut only when something sells through me: <Tbd k="cutRate">cut rate</Tbd>. Paid tools
              never buy a higher place in my answers.
            </p>
            <div className="grid g4" style={{ marginTop: 40 }}>
              {[
                ["Free listing", "$0", "Your listing in search and Ask Sheetah, and the chance to be Vetted."],
                ["Pro", "$39 a month", "What people nearby are asking for, a dashboard of views and saves, a richer profile."],
                ["Practice", "$99 a month", "Everything in Pro for a studio with several practitioners or rooms."],
                ["Sponsored spot", "$149 a month", "A featured place next to search results, always labeled as an ad."],
              ].map(([name, price, line]) => (
                <div key={name} className="tier">
                  <p className="eb">{name}</p>
                  <p className="price">{price}</p>
                  <p style={{ margin: 0, fontSize: 14, color: "rgba(250,248,242,.78)" }}>{line}</p>
                </div>
              ))}
            </div>
            <div className="row" style={{ marginTop: 40 }}>
              <Link href="/partners#apply" className="btn btn-g">Apply to join</Link>
              <Link href="/listings" className="btn btn-s">Claim your free listing</Link>
            </div>
          </div>
        </section>

        {/* Digest */}
        <section aria-labelledby="digest-h" className="wrap section grid g2" style={{ gap: 48, alignItems: "center" }}>
          <div>
            <p className="eb">The weekly digest</p>
            <h2 id="digest-h" className="h2" style={{ marginTop: 12 }}>Read it, <em>then go.</em></h2>
            <p className="lede">One email from me a week. What&apos;s on near you, and nothing else.</p>
          </div>
          <PreviewForm label="Sign up for the weekly digest" done="Thanks. Sign-up isn't connected yet, so nothing was saved.">
            <div className="row" style={{ alignItems: "end" }}>
              <label className="field" style={{ flex: "1 1 260px" }}>
                <span>Email address</span>
                <input className="input" type="email" name="email" required autoComplete="email" />
              </label>
              <button type="submit" className="btn btn-p">Sign me up</button>
            </div>
            <p className="form-note">Preview: this form doesn&apos;t send anything yet.</p>
          </PreviewForm>
        </section>
        <Faq items={HOME_FAQ} />
      </main>
      <SiteFooter />
    </>
  );
}
