import { Pic } from "@/components/Pic";
import type { Metadata } from "next";
import Link from "next/link";
import { PartnerHeader } from "@/components/PartnerHeader";
import { DashFooter } from "@/components/DashFooter";
import { PreviewForm } from "@/components/PreviewForm";
import { KEYWORDS } from "@/lib/keywords";
import { PARTNER } from "@/lib/sample/partner";

// Signed-in and form pages stay out of search, even after launch.
export const metadata: Metadata = { title: "Partner profile", robots: { index: false, follow: false } };

export default function PartnerProfile() {
  return (
    <>
      <PartnerHeader current="/partner/profile" />
      <main id="main" className="wrap section-tight">
        <p className="small"><Link href="/partner">← Back to your dashboard</Link></p>
        <h1 className="h2">Your profile.</h1>
        <p className="lede">This is what members see when they find you. A full profile, one certification and the insurance answer earn the Vetted badge.</p>
        <div className="grid g2" style={{ marginTop: 32, alignItems: "start" }}>
          <section aria-labelledby="edit-h" className="card card-pad stack">
            <h2 id="edit-h" className="ct">Edit details</h2>
            <PreviewForm label="Edit profile" className="stack" done="Preview only: nothing was saved. Profiles save once partner sign-in is switched on.">
              <div className="field"><label htmlFor="biz">Business name</label><input id="biz" className="input" defaultValue={PARTNER.business} /></div>
              <div className="field"><label htmlFor="city">City</label><input id="city" className="input" defaultValue={PARTNER.city} /></div>
              <div className="field"><label htmlFor="bio">About you</label><textarea id="bio" className="input" rows={4} defaultValue="Sound baths and reiki in a quiet studio. Small groups, evenings and Saturday mornings." /></div>
              <div className="field"><label htmlFor="spec">Main specialty</label>
                <select id="spec" className="input" defaultValue="sound-bath">{KEYWORDS.map((k) => <option key={k.slug} value={k.slug}>{k.label}</option>)}</select>
              </div>
              <div className="field"><label htmlFor="cert">Certification</label><input id="cert" className="input" placeholder="For example, Reiki Level II, 2021" /></div>
              <fieldset className="field" style={{ border: 0, padding: 0, margin: 0 }}>
                <legend>Do you carry professional liability insurance?</legend>
                <label className="check"><input type="radio" name="ins" value="yes" /> Yes</label>
                <label className="check"><input type="radio" name="ins" value="no" /> No</label>
              </fieldset>
              <button type="submit" className="btn btn-p" style={{ alignSelf: "start" }}>Save profile</button>
            </PreviewForm>
          </section>
          <section aria-labelledby="prev-h" className="card" style={{ overflow: "hidden" }}>
            <Pic pic="studio" className="photo" alt="Sample picture of a calm studio, shown until you add your own photo" />
            <div className="card-pad stack">
              <p className="eb" id="prev-h">How members see you</p>
              <h2 className="ct">{PARTNER.business}</h2>
              <p className="small" style={{ margin: 0 }}>{PARTNER.city}, Michigan · Sound bath · Reiki</p>
              <div className="chips"><span className="chip">Evenings</span><span className="chip">Saturday mornings</span><span className="chip">Small groups</span></div>
              <span className="badge badge-sample" style={{ alignSelf: "start" }}>Vetted badge: 2 steps left</span>
            </div>
          </section>
        </div>
      </main>
      <DashFooter who={PARTNER.business} links={[{ href: "/partner", label: "Dashboard" }, { href: "/", label: "Sign out" }]} />
    </>
  );
}
