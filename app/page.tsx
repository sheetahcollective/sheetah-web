import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { SampleNotice } from "@/components/SampleNotice";
import { SearchForm } from "@/components/SearchForm";
import { LocationBar } from "@/components/LocationBar";
import { PreviewForm } from "@/components/PreviewForm";
import { Tbd } from "@/components/Tbd";
import { keywordBySlug } from "@/lib/keywords";
import { Faq } from "@/components/Faq";
import { HOME_FAQ } from "@/lib/faqs";
import { Art, GlyphIcon, type Glyph } from "@/components/Art";
import { COLLECTION_PIC, type Pic as PicName } from "@/lib/images";
import { Pic } from "@/components/Pic";
import { EventCard } from "@/components/events/EventCard";
import { upcomingEvents } from "@/lib/events";
import { COLLECTIONS as ALL_COLLECTIONS } from "@/lib/sample/collections";

const WANDER = [
  {
    title: "People",
    line: "Healers, readers and bodyworkers who'll fuss over you a little.",
    links: ["reiki", "sound-healing", "tarot-reading", "massage", "breathwork"],
    tint: "tint-1",
    g: "sun" as Glyph,
    pic: "energy" as PicName,
  },
  {
    title: "Places",
    line: "Studios, circles, retreats and a cozy bed when you need one.",
    links: ["sound-bath", "moon-circle", "yoga", "wellness-retreat", "retreat-center", "eco-lodge"],
    tint: "tint-2",
    g: "moon" as Glyph,
    pic: "moon-circle" as PicName,
  },
  {
    title: "Shops",
    line: "Crystals, decks, candles and the lovely humans behind the counter.",
    links: ["crystal-shop", "metaphysical-shop", "crystals-and-stones", "tarot-decks", "candles", "herbal-tea"],
    tint: "tint-3",
    g: "star" as Glyph,
    pic: "crystals" as PicName,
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
        {/* Hero: Sheetah first, one ask (Dec 17: Mary asked for a calm, less wordy top like the PDF's Ask screen) */}
        <section aria-labelledby="hero-h" className="dark starfield hero-ask">
          <div className="wrap hero-ask-grid">
            <div style={{ minWidth: 0 }}>
              <Image src="/brand/sheetah.jpg" alt="" width={64} height={64} className="ask-avatar" priority />
              <p className="eb hero-eb">Ask Sheetah · anywhere in the U.S.</p>
              <h1 id="hero-h" className="h1 hero-h">
                I&apos;m here for you, babe. <em>How can I help?</em>
              </h1>
              <p className="hero-sub">Say it however it comes out. Messy counts.</p>
              <form action="/ask" method="get" className="hero-form" aria-label="Tell Sheetah how you feel">
                <label style={{ flex: "1 1 260px", minWidth: 0 }}>
                  <span className="sr-only">How are you feeling?</span>
                  <input type="text" name="say" placeholder="Wired, tired, can't switch off…" autoComplete="off" />
                </label>
                <button type="submit" className="btn btn-c">Match me</button>
              </form>
              <LocationBar tone="dark" className="hero-loc" />
              <div className="chips hero-chips">
                <Link href="/ask" className="chip">I have no idea</Link>
                <Link href="/ask?say=For%20the%20stress" className="chip">For the stress</Link>
                <Link href="/ask?say=Can%27t%20sleep" className="chip">Can&apos;t sleep</Link>
                <Link href="#wander" className="chip">Just browsing</Link>
              </div>
              <p className="form-note hero-note">
                Free, no account needed.
              </p>
            </div>
            <figure className="hero-figure">
              <Image
                src="/brand/sheetah.jpg"
                alt="Sheetah, a cheetah in a jewelled turban, looking straight at you"
                width={620}
                height={930}
                priority
                sizes="(min-width: 900px) 40vw, 0px"
              />
            </figure>
          </div>
        </section>

        {/* Search: still nationwide, now a quiet bar under the ask */}
        <section aria-labelledby="search-h" className="wrap" style={{ paddingTop: 40, paddingBottom: 40 }}>
          <h2 id="search-h" className="eb" style={{ marginBottom: 14 }}>Or search anything, anywhere in the U.S.</h2>
          <SearchForm compact />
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
                <ul className="ls event-grid" style={{ marginTop: 16 }}>
                  {thisWeek.map((e) => (
                    <EventCard key={e.id} e={e} />
                  ))}
                </ul>
              </div>
            )}
            <div className="grid g3" style={{ marginTop: 48 }}>
              {WANDER.map((w) => (
                <div key={w.title} className="card card-pad stack" style={{ gap: 16 }}>
                  <Art g={w.g} tint={w.tint} pic={w.pic} style={{ borderRadius: 12, aspectRatio: "16 / 7" }} />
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
                <Link key={c.slug} href={`/collections/${c.slug}`} className={`tile tile-pic ${c.tile}`}>
                  <Pic pic={COLLECTION_PIC[c.slug]} hints={[c.title]} alt="" sizes="(max-width: 700px) 100vw, 400px" eager />
                  <span className="tile-text">
                    <strong>{c.title}</strong>
                    <span>{c.partners.length} partners · sample</span>
                  </span>
                  <GlyphIcon g={c.glyph} size={18} className="glyph" />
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
