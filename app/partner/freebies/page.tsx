import type { Metadata } from "next";
import Link from "next/link";
import { PartnerHeader } from "@/components/PartnerHeader";
import { DashFooter } from "@/components/DashFooter";
import { PreviewForm } from "@/components/PreviewForm";
import { PARTNER } from "@/lib/sample/partner";

// Signed-in and form pages stay out of search, even after launch.
export const metadata: Metadata = { title: "Freebies", robots: { index: false, follow: false } };

const PAST = [
  { month: "November", title: "Free chakra check-in", claimed: "20 of 20" },
  { month: "October", title: "Pick-a-crystal at your first visit", claimed: "14 of 20" },
];

export default function PartnerFreebies() {
  const f = PARTNER.freebie;
  return (
    <>
      <PartnerHeader current="/partner/freebies" />
      <main id="main" className="wrap section-tight">
        <p className="small"><Link href="/partner">← Back to your dashboard</Link></p>
        <h1 className="h2">Your monthly freebie.</h1>
        <p className="lede">Members can claim one freebie a month from any partner. A good freebie brings someone through the door for the first time.</p>
        <div className="grid g2" style={{ marginTop: 32, alignItems: "start" }}>
          <div className="stack" style={{ gap: 24 }}>
            <section aria-labelledby="now-h" className="card card-pad stack">
              <div className="row between"><p className="eb">Live now · ends {f.ends}</p><span className="badge badge-ok">Live</span></div>
              <h2 id="now-h" className="ct">{f.title}</h2>
              <div className="meter" role="img" aria-label={`${f.claimed} of ${f.total} claimed`}><span style={{ width: `${(f.claimed / f.total) * 100}%` }} /></div>
              <p className="small" style={{ margin: 0 }}>{f.claimed} of {f.total} claimed.</p>
            </section>
            <section aria-labelledby="past-h" className="card card-pad stack">
              <h2 id="past-h" className="ct">Past freebies</h2>
              <div className="table-box">
                <table className="table">
                  <thead><tr><th scope="col">Month</th><th scope="col">Freebie</th><th scope="col">Claimed</th></tr></thead>
                  <tbody>{PAST.map((p) => <tr key={p.month}><td>{p.month}</td><td>{p.title}</td><td>{p.claimed}</td></tr>)}</tbody>
                </table>
              </div>
            </section>
          </div>
          <section aria-labelledby="new-h" className="card card-pad stack">
            <h2 id="new-h" className="ct">Set January&apos;s freebie</h2>
            <PreviewForm label="New freebie" className="stack" done="Preview only: nothing was saved. Freebies save once partner sign-in is switched on.">
              <div className="field"><label htmlFor="ft">What members get</label><input id="ft" className="input" placeholder="For example, a 15-minute reiki taster" required /></div>
              <div className="field"><label htmlFor="fn">How many</label><input id="fn" className="input" type="number" min={1} max={100} defaultValue={20} /></div>
              <div className="field"><label htmlFor="fd">Details members should know</label><textarea id="fd" className="input" rows={3} placeholder="Booking, where to go, anything to bring" /></div>
              <button type="submit" className="btn btn-p" style={{ alignSelf: "start" }}>Save freebie</button>
            </PreviewForm>
          </section>
        </div>
      </main>
      <DashFooter who={PARTNER.business} links={[{ href: "/partner", label: "Dashboard" }, { href: "/", label: "Sign out" }]} />
    </>
  );
}
