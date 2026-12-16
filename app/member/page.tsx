import type { Metadata } from "next";
import Link from "next/link";
import { MemberHeader } from "@/components/MemberHeader";
import { DashFooter } from "@/components/DashFooter";
import { Tbd } from "@/components/Tbd";
import { EARN, FREEBIES, MEMBER, SAVED_SEARCHES, TIERS, WARRIORS, tierFor } from "@/lib/sample/member";

// Signed-in and form pages stay out of search, even after launch.
export const metadata: Metadata = { title: "Your dashboard", robots: { index: false, follow: false } };

export default function MemberDashboard() {
  const { current, next } = tierFor(MEMBER.points);
  const toNext = next ? next.pts - MEMBER.points : 0;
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
            <div className="grid g4" style={{ marginTop: 32, gap: 16 }}>
              <div className="stat"><strong>{MEMBER.points}</strong><span>points</span></div>
              <div className="stat"><strong>{WARRIORS.length}</strong><span>Woobeing Warriors saved</span></div>
              <div className="stat"><strong>{SAVED_SEARCHES.length}</strong><span>saved searches</span></div>
              <div className="stat"><strong>1</strong><span>freebie to pick</span></div>
            </div>
          </div>
        </section>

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
                <div className={`photo tint-${(i % 3) + 1}`} aria-hidden="true">Freebie photo</div>
                <div className="card-pad stack" style={{ gap: 8 }}>
                  <p className="eb">Option {i + 1}</p>
                  <h3 className="ct">{f.title}</h3>
                  <p className="small" style={{ margin: 0 }}>{f.from} · {f.left}</p>
                  <button type="button" className="btn btn-p btn-sm" style={{ alignSelf: "start", marginTop: 8 }} aria-disabled="true">Pick this one</button>
                </div>
              </article>
            ))}
          </div>
          <p className="form-note">Preview: picking a freebie switches on with sign-in.</p>
        </section>
      </main>
      <DashFooter who={MEMBER.first} links={[{ href: "/member/account", label: "Account and points" }, { href: "/", label: "Sign out" }]} />
    </>
  );
}
