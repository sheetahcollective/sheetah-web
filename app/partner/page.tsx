import { Pic } from "@/components/Pic";
import type { Metadata } from "next";
import Link from "next/link";
import { PartnerHeader } from "@/components/PartnerHeader";
import { DashFooter } from "@/components/DashFooter";
import { Tbd } from "@/components/Tbd";
import { ADD_ONS, GUIDES, PARTNER } from "@/lib/sample/partner";

// Signed-in and form pages stay out of search, even after launch.
export const metadata: Metadata = { title: "Partner dashboard", robots: { index: false, follow: false } };

const TODOS = [
  { title: "Finish your profile", line: "Two things left. Members can filter for vetted partners.", href: "/partner/profile", cta: "Finish" },
  { title: "Set January's freebie", line: "December's is live: 9 of 20 claimed.", href: "/partner/freebies", cta: "Add freebie" },
  { title: "See what's in Pro", line: "What people nearby are asking for, plus a richer profile.", href: "/partner/account", cta: "See plans" },
];

export default function PartnerDashboard() {
  const f = PARTNER.freebie;
  return (
    <>
      <PartnerHeader current="/partner" />
      <main id="main">
        <section className="dark">
          <div className="wrap section-tight" style={{ paddingTop: 56, paddingBottom: 56 }}>
            <p className="eb">Partner dashboard · {PARTNER.business}</p>
            <h1 className="h2" style={{ marginTop: 12 }}>
              Welcome back, {PARTNER.first}. <em>Here&apos;s what Sheetah did for you.</em>
            </h1>
            <p className="lede">The last 30 days: how many people found you and saved you on Sheetah.</p>
            <div className="grid g4" style={{ marginTop: 32, gap: 16 }}>
              {PARTNER.stats.map((s) => (
                <div key={s.label} className="stat"><strong>{s.n}</strong><span>{s.label}</span></div>
              ))}
            </div>
          </div>
        </section>

        <div className="wrap section-tight grid g3" style={{ alignItems: "start" }}>
          <section aria-labelledby="plan-h" className="card card-pad stack">
            <div className="row between"><p id="plan-h" className="eb">Your plan</p><span className="badge badge-ok">Active</span></div>
            <h2 className="ct">{PARTNER.plan}</h2>
            <p className="small" style={{ margin: 0 }}>Listing: free. Sheetah&apos;s cut on sales: <Tbd k="cutRate">cut rate</Tbd></p>
            <p className="small" style={{ margin: 0 }}>Next step up: Pro at $39 a month, for demand insights and a richer profile.</p>
            <Link href="/partner/account" className="btn btn-p btn-sm" style={{ alignSelf: "start" }}>See plans</Link>
          </section>

          <section aria-labelledby="prof-h" className="card card-pad stack">
            <div className="row between"><h2 id="prof-h" className="ct">Your profile</h2><span className="badge badge-pink">{PARTNER.profileDone}% done</span></div>
            <div className="meter" role="img" aria-label={`Profile ${PARTNER.profileDone}% done`}><span style={{ width: `${PARTNER.profileDone}%` }} /></div>
            <ul className="tick"><li>Bio, photos and specialties</li><li>Hours and payment methods</li></ul>
            <p className="small" style={{ margin: 0 }}>Two things left: add one certification and answer the insurance question to earn the Vetted badge.</p>
            <Link href="/partner/profile" className="btn btn-s btn-sm" style={{ alignSelf: "start" }}>Finish profile</Link>
          </section>

          <section aria-labelledby="todo-h" className="card card-pad stack">
            <h2 id="todo-h" className="ct">Let&apos;s get you found.</h2>
            <ul className="stack" style={{ listStyle: "none", margin: 0, padding: 0 }}>
              {TODOS.map((t) => (
                <li key={t.title} style={{ borderTop: "1px solid var(--line)", paddingTop: 12 }}>
                  <strong style={{ fontSize: 14 }}>{t.title}</strong>
                  <span className="small" style={{ display: "block" }}>{t.line}</span>
                  <Link href={t.href} style={{ fontSize: 13, fontWeight: 700 }}>{t.cta} →</Link>
                </li>
              ))}
            </ul>
          </section>
        </div>

        <div className="wrap grid g2" style={{ alignItems: "start", paddingBottom: 48 }}>
          <section aria-labelledby="ins-h" className="card card-pad stack">
            <div className="row between"><p className="eb">What people nearby want</p><span className="badge badge-gold">In Pro</span></div>
            <h2 id="ins-h" className="ct">82 people within 10 miles searched for evening sound baths this month.</h2>
            <ul className="tick">{PARTNER.insights.map((i) => <li key={i}>{i}</li>)}</ul>
            <Link href="/partner/account" className="btn btn-s btn-sm" style={{ alignSelf: "start" }}>See Pro</Link>
          </section>

          <section aria-labelledby="fr-h" className="card card-pad stack">
            <p className="eb">Your December freebie · ends {f.ends}</p>
            <h2 id="fr-h" className="ct">{f.title}</h2>
            <div className="meter" role="img" aria-label={`${f.claimed} of ${f.total} claimed`}><span style={{ width: `${(f.claimed / f.total) * 100}%` }} /></div>
            <p className="small" style={{ margin: 0 }}>{f.claimed} of {f.total} claimed. Members see it on their dashboard and claim one freebie a month.</p>
            <Link href="/partner/freebies" className="btn btn-p btn-sm" style={{ alignSelf: "start" }}>Set January&apos;s freebie</Link>
          </section>
        </div>

        <section aria-labelledby="ev-h" className="wrap" style={{ paddingBottom: 48 }}>
          <div className="card card-pad stack" style={{ borderStyle: "dashed" }}>
            <h2 id="ev-h" className="ct">Your events</h2>
            <p className="small" style={{ margin: 0 }}>
              Posting events comes in the next version. Events per year on the free listing: <Tbd k="eventLimit">event limit</Tbd>.
            </p>
          </div>
        </section>

        <section aria-labelledby="boost-h" className="sand">
          <div className="wrap section-tight">
            <p className="eb">Optional · boost your visibility</p>
            <h2 id="boost-h" className="h2" style={{ marginTop: 12 }}>Want more eyes on you?</h2>
            <p className="lede">Nothing here is needed to be listed.</p>
            <div className="card card-pad row between" style={{ marginTop: 24 }}>
              <span>
                <strong className="ct" style={{ display: "block" }}>Sponsored spot in search</strong>
                <span className="small">Show up next to search results for your specialty near you, always labeled as an ad.</span>
              </span>
              <span className="row"><strong>$149 a month</strong><button type="button" className="btn btn-p btn-sm" aria-disabled="true">Add</button></span>
            </div>
            <div className="card card-pad" style={{ marginTop: 16 }}>
              <p style={{ margin: "0 0 12px" }}>
                <strong>More services from Sheetah.</strong> <Tbd k="addOnMenu">whether this menu stays</Tbd>
              </p>
              <ul className="stack" style={{ listStyle: "none", margin: 0, padding: 0 }}>
                {ADD_ONS.map((a) => (
                  <li key={a.name} className="row between" style={{ borderTop: "1px solid var(--line)", paddingTop: 12 }}>
                    <span style={{ flex: "1 1 300px" }}>
                      <strong style={{ fontSize: 14 }}>{a.name}</strong>
                      <span className="small" style={{ display: "block" }}>{a.line}</span>
                    </span>
                    <span className="small" style={{ fontWeight: 700, color: "var(--ink)" }}>{a.price}</span>
                  </li>
                ))}
              </ul>
              <p className="form-note">Not for sale yet. Prices from your prototype.</p>
            </div>
          </div>
        </section>

        <section aria-labelledby="guide-h" className="wrap section-tight">
          <p className="eb">Free for every partner</p>
          <h2 id="guide-h" className="h2" style={{ marginTop: 12 }}>Growth guides</h2>
          <div className="grid g3" style={{ marginTop: 24 }}>
            {GUIDES.map((g, i) => (
              <article key={g.title} className="card" style={{ overflow: "hidden" }}>
                <Pic pic={(["guide", "studio", "books"] as const)[i % 3]} className="photo" />
                <div className="card-pad stack" style={{ gap: 8 }}>
                  <p className="eb">{g.tag}</p>
                  <h3 className="ct">{g.title}</h3>
                  <p className="small" style={{ margin: 0 }}>{g.line}</p>
                  <button type="button" className="btn btn-s btn-sm" style={{ alignSelf: "start" }} aria-disabled="true">Download</button>
                </div>
              </article>
            ))}
          </div>
          <p className="form-note">Preview: guides are still to be written.</p>
        </section>
      </main>
      <DashFooter who={PARTNER.business} links={[{ href: "/partner/account", label: "Plan and billing" }, { href: "/", label: "Sign out" }]} />
    </>
  );
}
