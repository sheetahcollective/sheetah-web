import { Pic } from "@/components/Pic";
import type { Metadata } from "next";
import Link from "next/link";
import { MemberHeader } from "@/components/MemberHeader";
import { DashFooter } from "@/components/DashFooter";
import { Tbd } from "@/components/Tbd";
import { BundleCard } from "@/components/BundleCard";
import { CrystalRating } from "@/components/CrystalRating";
import { ReviewPrompt } from "@/components/ReviewPrompt";
import { money } from "@/lib/sample/catalog";
import { SAMPLE_SIGNALS, recommend, reviewsDue } from "@/lib/sample/recommend";
import { EARN, FREEBIES, MEMBER, SAVED_SEARCHES, TIERS, WARRIORS, tierFor } from "@/lib/sample/member";

// Signed-in and form pages stay out of search, even after launch.
export const metadata: Metadata = { title: "Your dashboard", robots: { index: false, follow: false } };

export default function MemberDashboard() {
  const { current, next } = tierFor(MEMBER.points);
  const toNext = next ? next.pts - MEMBER.points : 0;
  const picks = recommend(SAMPLE_SIGNALS);
  const due = reviewsDue(SAMPLE_SIGNALS);
  const pct = next ? Math.round(((MEMBER.points - current.pts) / (next.pts - current.pts)) * 100) : 100;

  return (
    <>
      <MemberHeader current="/member" />
      <main id="main">
        <section className="dark">
          <div className="wrap section-tight" style={{ paddingTop: 56, paddingBottom: 56 }}>
            <p className="eb">Your dashboard · {current.name}</p>
            <h1 className="h2" style={{ marginTop: 12 }}>
              Welcome back, {MEMBER.first}. <em>Here&apos;s what&apos;s yours.</em>
            </h1>
            <p style={{ margin: "12px 0 0", color: "rgba(250,248,242,.8)" }}>Your concierge for the seeker in you.</p>
            <div className="grid g4" style={{ marginTop: 32, gap: 16 }}>
              <div className="stat"><strong>{MEMBER.points}</strong><span>points</span></div>
              <div className="stat"><strong>{WARRIORS.length}</strong><span>Woobeing Warriors saved</span></div>
              <div className="stat"><strong>{SAVED_SEARCHES.length}</strong><span>saved searches</span></div>
              <div className="stat"><strong>1</strong><span>freebie to pick</span></div>
            </div>
          </div>
        </section>

        <section aria-labelledby="picks-h" className="wrap section-tight">
          <div className="row between">
            <h2 id="picks-h" className="h3" style={{ margin: 0 }}>Picked for you, {MEMBER.first}</h2>
            <Link href="/member/profile" className="small">Why these? See what I know about you</Link>
          </div>
          <p className="small" style={{ margin: "8px 0 24px" }}>
            Based on what you&apos;ve searched, saved, booked and rated. The more you use Sheetah, the better these get.
          </p>
          <div className="grid g2" style={{ alignItems: "start", gap: 24 }}>
            {picks.bundle && (
              <BundleCard
                bundle={picks.bundle}
                title="Take it home"
                intro={`Because you keep coming back to ${picks.topGroup?.toLowerCase()}.`}
                bundleName="Your picked bundle"
                signedIn
              />
            )}
            <div className="stack" style={{ gap: 16 }}>
              <section aria-labelledby="like-h" className="card card-pad">
                <h3 id="like-h" className="ct" style={{ margin: 0 }}>You might like</h3>
                <ul className="ls">
                  {picks.mightLike.map((p) => (
                    <li key={p.item.id} style={{ padding: "12px 0", borderTop: "1px solid var(--line)" }}>
                      <div className="row between" style={{ flexWrap: "nowrap", alignItems: "start" }}>
                        <div style={{ minWidth: 0 }}>
                          <strong>{p.item.name}</strong>
                          <span className="small"> · {p.item.seller}</span>
                          <div><CrystalRating value={p.item.rating} count={p.item.ratingCount} /></div>
                          <p className="why">{p.why}</p>
                        </div>
                        <strong>{money(p.item.price)}</strong>
                      </div>
                    </li>
                  ))}
                </ul>
              </section>
              {picks.wildcard && (
                <section aria-labelledby="wild-h" className="card card-pad wildcard">
                  <div className="row between">
                    <h3 id="wild-h" className="ct" style={{ margin: 0 }}>Wildcard</h3>
                    <span className="badge badge-pink">Something new</span>
                  </div>
                  <p style={{ margin: "8px 0 0" }}>
                    <strong>{picks.wildcard.item.name}</strong>
                    <span className="small"> · {picks.wildcard.item.seller} · {money(picks.wildcard.item.price)}</span>
                  </p>
                  <CrystalRating value={picks.wildcard.item.rating} count={picks.wildcard.item.ratingCount} />
                  <p className="why">{picks.wildcard.why}</p>
                </section>
              )}
            </div>
          </div>
        </section>

        {/* Dec 18 (Mary's call): layer three, shown as coming later, no health claims */}
        <section aria-labelledby="watch-h" className="wrap section-tight" style={{ paddingTop: 0 }}>
          <div className="layer-card layer-later">
            <p className="layer-tag"><span className="badge">Coming later</span></p>
            <h2 id="watch-h" className="h3">See what&apos;s working for you</h2>
            <p className="small">
              One day you&apos;ll be able to connect an Apple Watch, Garmin or Oura, if you want to, and see how your sleep and heart rate
              line up with what you book. Nothing connects yet, and nothing is read from your devices.{" "}
              <Tbd k="memberPlan">whether this becomes a paid plan</Tbd>
            </p>
          </div>
        </section>

        {due.length > 0 && (
          <section aria-labelledby="rev-h" className="wrap section-tight" style={{ paddingTop: 0 }}>
            <div className="card card-pad stack" style={{ gap: 16 }}>
              <h2 id="rev-h" className="ct" style={{ margin: 0 }}>How was it?</h2>
              <p className="small" style={{ margin: 0 }}>Rate what you&apos;ve booked and bought in crystals. It helps other members and sharpens your picks.</p>
              <div className="grid g2" style={{ gap: 24 }}>
                {due.map((d) => (
                  <ReviewPrompt
                    key={d.signal.id}
                    id={d.signal.id}
                    name={d.item.name}
                    when={d.signal.date}
                    kind={d.signal.kind === "booking" ? "booking" : "purchase"}
                  />
                ))}
              </div>
            </div>
          </section>
        )}

        <div className="wrap section-tight grid g3" style={{ alignItems: "start" }}>
          <section aria-labelledby="mem-h" className="card card-pad stack">
            <div className="row between">
              <p className="eb" id="mem-h">Membership</p>
              <span className="badge badge-ok">Active</span>
            </div>
            <h2 className="ct">Free member</h2>
            <p className="small" style={{ margin: 0 }}>Search, Ask Sheetah, points and monthly freebies, all free.</p>
            <p className="small" style={{ margin: 0 }}>
              Paid plan: <Tbd k="memberPlan">paid member plan</Tbd>
            </p>
          </section>

          <section aria-labelledby="war-h" className="card card-pad stack">
            <div className="row between">
              <h2 id="war-h" className="ct">Your Woobeing Warriors</h2>
            </div>
            <p className="small" style={{ margin: 0 }}>The practitioners and shops you&apos;ve hearted.</p>
            <ul className="ls">
              {WARRIORS.map((w) => (
                <li key={w.name} className="row" style={{ padding: "12px 0", flexWrap: "nowrap" }}>
                  <span className="avatar">{w.initials}</span>
                  <span style={{ flex: 1, minWidth: 0 }}>
                    <strong style={{ display: "block", fontSize: 14 }}>{w.name}</strong>
                    <span className="small">{w.line}</span>
                  </span>
                </li>
              ))}
            </ul>
          </section>

          <section aria-labelledby="saved-h" className="card card-pad stack">
            <h2 id="saved-h" className="ct">Saved searches</h2>
            <ul className="ls">
              {SAVED_SEARCHES.map((s) => (
                <li key={s}><Link href={`/search?q=${encodeURIComponent(s.split(" near ")[0])}&where=${encodeURIComponent(s.split(" near ")[1])}`}>{s}</Link></li>
              ))}
            </ul>
            <p className="small" style={{ margin: 0 }}>Your wellness calendar of saved events arrives with events, in the next version.</p>
          </section>
        </div>

        <section aria-labelledby="rew-h" className="sand">
          <div className="wrap section-tight grid g2" style={{ alignItems: "start", gap: 32 }}>
            <div className="stack" style={{ gap: 16 }}>
              <p className="eb">Your rewards</p>
              <h2 id="rew-h" className="h2">Earn points, babe.</h2>
              <div className="card card-pad stack">
                <p className="ct">{MEMBER.points} points · {current.name}</p>
                <div className="meter" role="img" aria-label={`${pct}% of the way to ${next?.name ?? "the top"}`}>
                  <span style={{ width: `${pct}%` }} />
                </div>
                {next && <p className="small" style={{ margin: 0 }}>{toNext} points to {next.name}</p>}
              </div>
              <ul className="stack" style={{ listStyle: "none", margin: 0, padding: 0 }}>
                {EARN.map((e) => (
                  <li key={e.title} className="card card-pad row between" style={{ padding: 16 }}>
                    <span>
                      <strong style={{ fontSize: 14 }}>{e.title}</strong> <span className="badge badge-pink">+{e.pts}</span>
                      <span className="small" style={{ display: "block" }}>{e.line}</span>
                    </span>
                    {e.done ? <span className="badge badge-ok">✓ Done</span> : <button type="button" className="btn btn-s btn-sm" aria-disabled="true">{e.cta}</button>}
                  </li>
                ))}
              </ul>
            </div>
            <div className="stack" style={{ gap: 16 }}>
              <p className="eb">Reward tiers · names <Tbd k="tierNames">tier names</Tbd></p>
              <h2 className="h2">The more you go, the more you get.</h2>
              <ol className="stack" style={{ listStyle: "none", margin: 0, padding: 0 }}>
                {TIERS.map((t) => (
                  <li key={t.name} className="card card-pad" style={{ padding: 16, borderColor: t.name === current.name ? "var(--magenta)" : undefined, borderWidth: t.name === current.name ? 2 : 1 }}>
                    <p className="eb">{t.pts} pts{t.name === current.name ? " · You" : ""}</p>
                    <p className="ct" style={{ fontSize: 18 }}>{t.name}</p>
                    <p className="small" style={{ margin: 0 }}>{t.perks}</p>
                  </li>
                ))}
              </ol>
              <p className="small" style={{ margin: 0 }}>Member prices and discounts: <Tbd k="memberDiscount">member discount</Tbd>.</p>
            </div>
          </div>
        </section>

        <section aria-labelledby="free-h" className="wrap section-tight">
          <p className="eb">December freebies · 15 days left</p>
          <h2 id="free-h" className="h2" style={{ marginTop: 12 }}>Pick your free gift, before they&apos;re gone.</h2>
          <p className="lede">One a month, from shops near you.</p>
          <div className="grid g3" style={{ marginTop: 24 }}>
            {FREEBIES.map((f, i) => (
              <article key={f.title} className="card" style={{ overflow: "hidden" }}>
                <Pic hints={[f.title]} className="photo" />
                <div className="card-pad stack" style={{ gap: 8 }}>
                  <p className="eb">Option {i + 1}</p>
                  <h3 className="ct">{f.title}</h3>
                  <p className="small" style={{ margin: 0 }}>{f.from} · {f.left}</p>
                  <button type="button" className="btn btn-p btn-sm" style={{ alignSelf: "start", marginTop: 8 }} aria-disabled="true">Pick this one</button>
                </div>
              </article>
            ))}
          </div>
          <p style={{ marginTop: 20 }}><Link href="/member/free">See all of this month&apos;s freebies →</Link></p>
          <p className="form-note">Preview: picking a freebie switches on with sign-in.</p>
        </section>
      </main>
      <DashFooter who={MEMBER.first} links={[{ href: "/member/account", label: "Account and points" }, { href: "/", label: "Sign out" }]} />
    </>
  );
}
