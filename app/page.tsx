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

const WANDER = [
  {
    title: "People",
    line: "Practitioners who do something for you.",
    links: ["reiki", "sound-healing", "tarot-reading", "massage", "breathwork"],
    tint: "tint-1",
  },
  {
    title: "Places",
    line: "Studios, circles and somewhere to be.",
    links: ["sound-bath", "moon-circle", "yoga", "cacao-ceremony", "wellness-retreat"],
    tint: "tint-2",
  },
  {
    title: "Shops",
    line: "Crystals, herbs and the people behind the counter.",
    links: ["crystal-shop", "metaphysical-shop", "herb-shop", "herbalist", "aromatherapy"],
    tint: "tint-3",
  },
];

const COLLECTIONS = [
  { count: "7 partners", title: "For when you can't sleep", line: "Sound, herbs, and one very good pillow spray." },
  { count: "9 partners", title: "Never tried any of this", line: "Places that are kind to first-timers and say so." },
  { count: "5 partners", title: "Worth the drive", line: "Out of town, and you'll want the whole Saturday." },
];

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

export default function Home() {
  return (
    <>
      <SampleNotice>
        Preview of the first version. Search results, featured businesses and matches on this page are sample content.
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
              anything, or tell Sheetah how you feel and she&apos;ll pick for you.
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
              <span style={{ fontFamily: "var(--serif)", fontStyle: "italic", fontSize: 20 }}>Not sure what to type? Tell Sheetah instead</span>
              <span aria-hidden="true" style={{ color: "var(--berry)", fontWeight: 700 }}>→</span>
            </Link>
          </div>

          <div aria-label="Sample search results" className="card" style={{ boxShadow: "0 14px 40px rgba(11,8,38,.18)", overflow: "hidden", minWidth: 0 }}>
            <div style={{ padding: "24px 24px 8px" }}>
              <p className="eb">Sample · you searched sound bath</p>
              <p className="small" style={{ margin: "8px 0 0" }}>Ranked by fit, not by who paid.</p>
            </div>
            {[
              { kind: "Studio · evenings", name: "The Long Exhale", line: "Sound bath for sleep · 6 mi", tint: "tint-1" },
              { kind: "Practitioner · one-to-one", name: "Willow & Stone", line: "Sound healing · 4 mi", tint: "tint-2" },
              { kind: "Shop · workshops", name: "The Gilded Eye", line: "Crystal bowls and readings · 6 mi", tint: "tint-3" },
            ].map((r) => (
              <div key={r.name} className="result" style={{ borderTop: "1px solid var(--line)" }}>
                <div className={`photo ${r.tint}`} aria-hidden="true">Photo</div>
                <div style={{ minWidth: 0 }}>
                  <p className="eb" style={{ fontSize: 9.5 }}>{r.kind}</p>
                  <p className="ct">{r.name}</p>
                  <p className="small" style={{ margin: 0 }}>{r.line}</p>
                </div>
                <span className="badge badge-sample">Sample</span>
              </div>
            ))}
            <p className="small" style={{ margin: 0, padding: "16px 24px 24px", borderTop: "1px solid var(--line)" }}>
              Live results arrive once the search provider is switched on.
            </p>
          </div>
        </section>

        {/* Have a wander */}
        <section id="wander" aria-labelledby="wander-h" className="sand">
          <div className="wrap section">
            <p className="eb">People, places, shops</p>
            <h2 id="wander-h" className="h2" style={{ marginTop: 12 }}>Have a wander, then.</h2>
            <div className="grid g3" style={{ marginTop: 40 }}>
              {WANDER.map((w) => (
                <div key={w.title} className="card card-pad stack" style={{ gap: 16 }}>
                  <div className={`photo ${w.tint}`} style={{ borderRadius: 10, aspectRatio: "16 / 7" }} aria-hidden="true" />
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
        <section id="ask" aria-labelledby="ask-h" className="dark">
          <div className="wrap section grid" style={{ gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 380px), 1fr))", gap: 64, alignItems: "center" }}>
            <figure style={{ margin: 0 }}>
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
                You don&apos;t have to know what it&apos;s called. Answer two questions, and I&apos;ll match you with somebody nearby, with
                the reason, every time.
              </p>
              <div className="card card-pad" style={{ marginTop: 32, color: "var(--ink)", display: "grid", gridTemplateColumns: "minmax(0,1fr) auto", gap: 16 }}>
                <div style={{ minWidth: 0 }}>
                  <p className="eb">A sample match · picked for tonight</p>
                  <p className="ct" style={{ marginTop: 8, fontSize: 25 }}>The Long Exhale</p>
                  <p className="small" style={{ margin: "4px 0 0" }}>Restorative sound · 6 mi · Thursday 7 PM</p>
                  <p className="quote" style={{ margin: "12px 0 0" }}>
                    “You said you can&apos;t switch off after work. She keeps evening slots for people coming straight from the office.”
                  </p>
                </div>
                <span className="badge badge-sample">Sample</span>
              </div>
              <div className="row" style={{ marginTop: 32 }}>
                <Link href="/ask" className="btn btn-c">Ask Sheetah</Link>
                <span className="form-note" style={{ margin: 0 }}>Not a crisis service or a doctor. If you need one of those, I&apos;ll say so.</span>
              </div>
            </div>
          </div>
        </section>

        {/* Featured collections (Michigan first) */}
        <section aria-labelledby="coll-h" className="wrap section">
          <div className="row between" style={{ alignItems: "end" }}>
            <div>
              <p className="eb">Featured in Michigan · picked by hand</p>
              <h2 id="coll-h" className="h2" style={{ marginTop: 12 }}>Picked by hand, never bought.</h2>
            </div>
            <Link href="/listings" className="btn btn-s">Michigan directory</Link>
          </div>
          <div className="grid g3" style={{ marginTop: 40 }}>
            {COLLECTIONS.map((c, i) => (
              <article key={c.title} className="card" style={{ overflow: "hidden" }}>
                <div className={`photo tint-${(i % 3) + 1}`} aria-hidden="true">Collection photo</div>
                <div className="card-pad stack" style={{ gap: 8 }}>
                  <div className="row between">
                    <p className="eb">{c.count}</p>
                    <span className="badge badge-sample">Sample</span>
                  </div>
                  <h3 className="ct">{c.title}</h3>
                  <p className="small" style={{ margin: 0 }}>{c.line}</p>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* Membership */}
        <section id="membership" aria-labelledby="mem-h" className="sand">
          <div className="wrap section grid g2" style={{ gap: 48, alignItems: "start" }}>
            <div>
              <p className="eb">Membership</p>
              <h2 id="mem-h" className="h2" style={{ marginTop: 12 }}>
                Free for everyone. <em>Really.</em>
              </h2>
              <p className="lede">
                Searching, asking Sheetah, saving your favorites and earning points cost nothing. Sign up to get your own dashboard.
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
                  <li>Ask Sheetah, with a reason for every match</li>
                  <li>Save your Woobeing Warriors in one place</li>
                  <li>Points and a free gift from a local shop each month</li>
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
              Your listing is free. Sheetah takes a cut only when something sells through Sheetah: <Tbd k="cutRate">cut rate</Tbd>.
              Paid tools never buy a higher place.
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
                  <p style={{ margin: 0, fontSize: 14, color: "var(--lilac)" }}>{line}</p>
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
            <h2 id="digest-h" className="h2" style={{ marginTop: 12 }}>Read it, then go.</h2>
            <p className="lede">One email a week. What&apos;s on near you, and nothing else.</p>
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
