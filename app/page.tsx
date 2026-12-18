import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { SampleNotice } from "@/components/SampleNotice";
import { SearchForm } from "@/components/SearchForm";
import { LocationBar } from "@/components/LocationBar";
import { TypingAskInput } from "@/components/TypingAskInput";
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
import { BundleCard } from "@/components/BundleCard";
import { itemById, type CatalogItem } from "@/lib/sample/catalog";

// Her example from the Dec 18 call: a sound bath, a singing bowl or a
// frequency device, a book and a playlist.
const EXAMPLE_BUNDLE = {
  experience: itemById("exp-sound-evening"),
  products: ["prd-bowl", "prd-tuning"].map((id) => itemById(id)).filter((i): i is CatalogItem => Boolean(i)),
  book: itemById("bk-sound"),
  playlist: itemById("pl-hum"),
};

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
        {/* Hero (Dec 18, Mary's call): her headline on top, Sheetah the concierge in the box */}
        <section aria-labelledby="hero-h" className="dark starfield hero-ask">
          <div className="wrap hero-ask-grid">
            <div style={{ minWidth: 0 }}>
              <p className="eb hero-eb">Sheetah · concierge for the seeker in you</p>
              <h1 id="hero-h" className="h1 hero-h">
                Crystals, cortisol, <em>and everything in between.</em>
              </h1>
              <p className="hero-sub">Finally, all in one place.</p>
              <div className="concierge">
                <div className="concierge-who">
                  <Image src="/brand/sheetah.jpg" alt="" width={44} height={44} className="concierge-avatar" priority />
                  <p className="concierge-says">
                    I&apos;m here for you, babe. <em>How can I help?</em>
                  </p>
                </div>
                <form action="/ask" method="get" className="hero-form" aria-label="Ask Sheetah">
                  <label style={{ flex: "1 1 260px", minWidth: 0 }}>
                    <span className="sr-only">Ask Sheetah anything</span>
                    <TypingAskInput name="say" />
                  </label>
                  <button type="submit" className="btn btn-c">Match me</button>
                </form>
                <LocationBar tone="dark" className="hero-loc" />
                <div className="chips hero-chips">
                  <Link href="/ask?say=sound%20bath%20near%20me" className="chip">Sound bath near me</Link>
                  <Link href="/ask?say=help%20me%20sleep%20better" className="chip">Help me sleep better</Link>
                  <Link href="/ask?say=a%20book%20for%20my%20Saturn%20return" className="chip">A book for my Saturn return</Link>
                  <Link href="/ask" className="chip">Surprise me</Link>
                </div>
              </div>
              <p className="form-note hero-note">
                Free, no account needed. For the seeker who reads their birth chart and the one who reads their sleep score.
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

        {/* Dec 18 (Mary's call): the dimensions, from what we find now to what comes later */}
        <section aria-labelledby="between-h" className="wrap section">
          <p className="eb">What &ldquo;everything in between&rdquo; means</p>
          <h2 id="between-h" className="h2" style={{ marginTop: 12, maxWidth: 820 }}>
            One ask, <em>and the whole of you gets looked after.</em>
          </h2>
          <div className="layers" style={{ marginTop: 40 }}>
            <article className="layer-card layer-now">
              <p className="layer-tag"><span className="badge badge-now">Here now</span></p>
              <h3 className="h3">Find your people and places</h3>
              <p className="small">Practitioners, sound baths, circles, classes, fairs and shops, anywhere in the U.S. Matching starts in Michigan.</p>
              <ul className="ls layer-links">
                <li><Link href="/search?q=Sound%20bath">Sound baths</Link></li>
                <li><Link href="/search?q=Reiki">Reiki</Link></li>
                <li><Link href="/events">Fairs and events</Link></li>
                <li><Link href="/listings">Michigan directory</Link></li>
              </ul>
            </article>
            <article className="layer-card layer-next">
              <p className="layer-tag"><span className="badge badge-pink">Coming next</span></p>
              <h3 className="h3">Feed the whole you</h3>
              <p className="small">Books to read, music to sink into, art to look at, and places worth the trip, matched to your vibe.</p>
              <ul className="ls layer-grid">
                <li><GlyphIcon g="moon" size={16} /> Books</li>
                <li><GlyphIcon g="star" size={16} /> Music and playlists</li>
                <li><GlyphIcon g="sun" size={16} /> Art</li>
                <li><Link href="/search?q=Wellness%20retreat"><GlyphIcon g="moon" size={16} /> Retreats and stays</Link></li>
              </ul>
            </article>
            <article className="layer-card layer-later">
              <p className="layer-tag"><span className="badge">Coming later</span></p>
              <h3 className="h3">See what&apos;s working for you</h3>
              <p className="small">
                Connect an Apple Watch, Garmin or Oura, if you want to, and see how your sleep and heart rate line up with your sound
                baths, breathwork and early nights. Nothing connects yet.
              </p>
            </article>
          </div>
          <div className="layer-ribbon">
            <p className="eb" style={{ margin: 0 }}>Things to take home, all the way through</p>
            <p style={{ margin: 0 }}>
              Crystals, sage bundle kits, singing bowls and tuning forks, crystal mats, plus art prints, book drops and playlist collabs.
            </p>
          </div>
        </section>

        {/* Dec 18: an example of a result with its "Take it home" bundle */}
        <section aria-labelledby="home-h" className="sand">
          <div className="wrap section grid g2" style={{ gap: 48, alignItems: "start" }}>
            <div>
              <p className="eb">How a match comes back · sample</p>
              <h2 id="home-h" className="h2" style={{ marginTop: 12 }}>
                Ask for a sound bath. <em>Take the whole ritual home.</em>
              </h2>
              <p className="lede">
                Every match comes with a little bundle: something to use, something to read and something to listen to. Add one thing,
                or the lot.
              </p>
              <p className="small">
                Books and products come through shops and brands I work with, and I earn a small share when you buy. It never changes who
                I match you with.
              </p>
            </div>
            <BundleCard bundle={EXAMPLE_BUNDLE} intro="You asked for a sound bath near you." bundleName="Sound bath bundle" />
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
                Free for seekers. <em>Really.</em>
              </h2>
              <p className="lede">
                Searching, asking me and saving your favorites cost nothing. Make a free account and I&apos;ll remember what you&apos;re
                into. If a paid plan ever comes, it&apos;ll be for the watch and ring part, later on.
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
                <h3 className="ct">A paid plan, later?</h3>
                <p className="small" style={{ margin: 0 }}>
                  Only once you can connect a watch or ring: <Tbd k="memberPlan">whether there is a paid plan, and its price</Tbd>. Member prices on events:{" "}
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
