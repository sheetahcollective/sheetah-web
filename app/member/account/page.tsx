import type { Metadata } from "next";
import Link from "next/link";
import { MemberHeader } from "@/components/MemberHeader";
import { DashFooter } from "@/components/DashFooter";
import { Tbd } from "@/components/Tbd";
import { MEMBER, POINTS_HISTORY, tierFor } from "@/lib/sample/member";

// Signed-in and form pages stay out of search, even after launch.
export const metadata: Metadata = { title: "Account and points", robots: { index: false, follow: false } };

export default function MemberAccount() {
  const { next } = tierFor(MEMBER.points);
  return (
    <>
      <MemberHeader current="/member/account" />
      <main id="main" className="wrap section-tight">
        <p className="small"><Link href="/member">← Back to your dashboard</Link></p>
        <h1 className="h2">Your account and points.</h1>
        <div className="grid g2" style={{ marginTop: 32, alignItems: "start" }}>
          <div className="stack" style={{ gap: 24 }}>
            <section aria-labelledby="prof-h" className="card card-pad stack">
              <h2 id="prof-h" className="ct">Profile</h2>
              <dl style={{ margin: 0, display: "grid", gridTemplateColumns: "auto 1fr", gap: "8px 24px", fontSize: 14 }}>
                <dt className="small">Name</dt><dd style={{ margin: 0 }}>{MEMBER.name}</dd>
                <dt className="small">Email</dt><dd style={{ margin: 0 }}>{MEMBER.email}</dd>
              </dl>
              <button type="button" className="btn btn-s btn-sm" style={{ alignSelf: "start" }} aria-disabled="true">Edit profile</button>
            </section>
            <section aria-labelledby="ms-h" className="card card-pad stack">
              <div className="row between"><h2 id="ms-h" className="ct">Membership</h2><span className="badge badge-ok">Active</span></div>
              <p style={{ margin: 0 }}>Free member</p>
              <p className="small" style={{ margin: 0 }}>Paid plan: <Tbd k="memberPlan">paid member plan</Tbd></p>
            </section>
            <section aria-labelledby="bill-h" className="card card-pad stack" style={{ borderStyle: "dashed" }}>
              <h2 id="bill-h" className="ct">Billing</h2>
              <p className="small" style={{ margin: 0 }}>Nothing to pay. Billing appears here when bookings and any paid plan switch on, handled by the payment company, so Sheetah never sees your full card number.</p>
            </section>
          </div>
          <section aria-labelledby="hist-h" className="card card-pad stack">
            <h2 id="hist-h" className="ct">Points history</h2>
            <div className="grid g3" style={{ gap: 12 }}>
              <div><p className="eb">Balance</p><p className="ct">{MEMBER.points}</p></div>
              <div><p className="eb">Earned</p><p className="ct">{MEMBER.earned}</p></div>
              <div><p className="eb">Redeemed</p><p className="ct">{MEMBER.redeemed}</p></div>
            </div>
            <div className="table-box">
              <table className="table">
                <thead><tr><th scope="col">Date</th><th scope="col">What for</th><th scope="col" style={{ textAlign: "right" }}>Points</th></tr></thead>
                <tbody>
                  {POINTS_HISTORY.map((p, i) => (
                    <tr key={i}><td>{p.date}</td><td>{p.what}</td><td style={{ textAlign: "right", fontWeight: 700 }}>{p.pts > 0 ? `+${p.pts}` : `−${Math.abs(p.pts)}`}</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            {next && <p className="small" style={{ margin: 0 }}>{next.pts - MEMBER.points} points to {next.name}. Next: {next.perks}</p>}
          </section>
        </div>
      </main>
      <DashFooter who={MEMBER.first} links={[{ href: "/member", label: "Dashboard" }, { href: "/", label: "Sign out" }]} />
    </>
  );
}
