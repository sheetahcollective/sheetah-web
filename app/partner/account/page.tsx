import type { Metadata } from "next";
import Link from "next/link";
import { PartnerHeader } from "@/components/PartnerHeader";
import { DashFooter } from "@/components/DashFooter";
import { Tbd } from "@/components/Tbd";
import { PARTNER } from "@/lib/sample/partner";

// Signed-in and form pages stay out of search, even after launch.
export const metadata: Metadata = { title: "Plan and billing", robots: { index: false, follow: false } };

const PLANS = [
  { name: "Free listing", price: "$0", items: ["Your profile in search and Ask Sheetah", "One freebie a month", "The chance to earn the Vetted badge"], current: true },
  { name: "Pro", price: "$39 a month", items: ["What people nearby are asking for", "Views, saves and clicks over time", "A richer profile"] },
  { name: "Practice", price: "$99 a month", items: ["Everything in Pro", "Several practitioners or rooms", "Priority support"] },
];

export default function PartnerAccount() {
  return (
    <>
      <PartnerHeader current="/partner/account" />
      <main id="main" className="wrap section-tight">
        <p className="small"><Link href="/partner">← Back to your dashboard</Link></p>
        <h1 className="h2">Plan and billing.</h1>
        <p className="lede">Sheetah&apos;s cut on sales through Sheetah: <Tbd k="cutRate">cut rate</Tbd>. Plans buy tools, never a higher place in search.</p>
        <div className="grid g3" style={{ marginTop: 32 }}>
          {PLANS.map((p) => (
            <section key={p.name} aria-label={p.name} className="card card-pad stack" style={p.current ? { borderColor: "var(--magenta)", borderWidth: 2 } : undefined}>
              <div className="row between"><h2 className="ct">{p.name}</h2>{p.current && <span className="badge badge-pink">Your plan</span>}</div>
              <p style={{ margin: 0, fontWeight: 700 }}>{p.price}</p>
              <ul className="tick">{p.items.map((i) => <li key={i}>{i}</li>)}</ul>
              {!p.current && <button type="button" className="btn btn-s btn-sm" style={{ alignSelf: "start" }} aria-disabled="true">Switch (coming soon)</button>}
            </section>
          ))}
        </div>
        <div className="grid g2" style={{ marginTop: 24, alignItems: "start" }}>
          <section aria-labelledby="sp-h" className="card card-pad stack">
            <h2 id="sp-h" className="ct">Sponsored spot</h2>
            <p className="small" style={{ margin: 0 }}>$149 a month on any plan. A featured place next to search results, always labeled as an ad.</p>
            <button type="button" className="btn btn-s btn-sm" style={{ alignSelf: "start" }} aria-disabled="true">Add (coming soon)</button>
          </section>
          <section aria-labelledby="bill-h" className="card card-pad stack" style={{ borderStyle: "dashed" }}>
            <h2 id="bill-h" className="ct">Billing</h2>
            <p className="small" style={{ margin: 0 }}>Nothing to pay on the free listing. Paid plans switch on later, handled by the payment company, so Sheetah never sees a full card number.</p>
          </section>
        </div>
      </main>
      <DashFooter who={PARTNER.business} links={[{ href: "/partner", label: "Dashboard" }, { href: "/", label: "Sign out" }]} />
    </>
  );
}
