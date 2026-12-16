import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";
import Link from "next/link";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { PreviewForm } from "@/components/PreviewForm";
import { Tbd } from "@/components/Tbd";
import { KEYWORDS } from "@/lib/keywords";
import { Faq } from "@/components/Faq";
import { PARTNERS_FAQ } from "@/lib/faqs";

export const metadata: Metadata = pageMeta({
  title: "For partners",
  description: "List your practice, studio or shop on Sheetah for free. Get found by people searching for what you offer.",
  path: "/partners",
});

const PLANS = [
  { name: "Free listing", price: "$0", who: "Everyone", items: ["Your profile in search and Ask Sheetah", "Every category", "The chance to earn the Vetted badge"] },
  { name: "Pro", price: "$39 a month", who: "Solo practitioners and shops", items: ["What people nearby are asking for", "A dashboard of views, saves and bookings", "A richer profile"] },
  { name: "Practice", price: "$99 a month", who: "Studios and practices", items: ["Everything in Pro", "Several practitioners or rooms", "A shared calendar and priority support"] },
  { name: "Sponsored spot", price: "$149 a month", who: "Any business, on any plan", items: ["A featured place next to search results", "Always labeled as an ad", "Never mixed into Sheetah's picks"] },
];

export default function PartnersPage() {
  return (
    <>
      <SiteHeader current="/partners" />
      <main id="main">
        <section className="dark">
          <div className="wrap section">
            <p className="eb">For partners · practitioners, shops, studios, makers</p>
            <h1 className="h2" style={{ marginTop: 12, maxWidth: 860 }}>
              Made something? <em>Let the right people find you.</em>
            </h1>
            <p className="lede">
              Listing is free. You only pay Sheetah when something sells through Sheetah: <Tbd k="cutRate">cut rate</Tbd>. Paid plans buy tools and
              proof, never a higher place. The Vetted badge and Sheetah&apos;s picks are earned.
            </p>
            <div className="row" style={{ marginTop: 32 }}>
              <a href="#apply" className="btn btn-g">Apply to join</a>
              <Link href="/listings" className="btn btn-s">Claim an existing listing</Link>
            </div>
          </div>
        </section>

        <section aria-labelledby="plans-h" className="wrap section">
          <h2 id="plans-h" className="h2">Plans</h2>
          <div className="grid g4" style={{ marginTop: 32 }}>
            {PLANS.map((p) => (
              <div key={p.name} className="card card-pad stack">
                <p className="eb">{p.who}</p>
                <h3 className="h3">{p.name}</h3>
                <p className="ct">{p.price}</p>
                <ul className="tick">
                  {p.items.map((i) => <li key={i}>{i}</li>)}
                </ul>
              </div>
            ))}
          </div>
          <p className="small" style={{ marginTop: 24 }}>
            Events on the free listing: <Tbd k="eventLimit">event limit</Tbd>. Event and product sales come in a later version.
          </p>
        </section>

        <section id="apply" aria-labelledby="apply-h" className="sand">
          <div className="wrap section grid g2" style={{ gap: 48, alignItems: "start" }}>
            <div>
              <h2 id="apply-h" className="h2">Apply to join.</h2>
              <p className="lede">Applications are read by a person. Listing is free, and you can upgrade any time.</p>
            </div>
            <PreviewForm label="Apply to join Sheetah" className="card card-pad stack" style={{ gap: 16 }}>
              <label className="field"><span>Your name</span><input className="input" name="name" required autoComplete="name" /></label>
              <label className="field"><span>Business name</span><input className="input" name="business" required autoComplete="organization" /></label>
              <label className="field"><span>Email</span><input className="input" type="email" name="email" required autoComplete="email" /></label>
              <label className="field"><span>City and state</span><input className="input" name="city" required /></label>
              <label className="field">
                <span>What do you offer?</span>
                <select className="input" name="specialty" required defaultValue="">
                  <option value="" disabled>Pick the closest one</option>
                  {KEYWORDS.map((k) => <option key={k.slug} value={k.slug}>{k.label}</option>)}
                </select>
              </label>
              <label className="field"><span>Website or Instagram (optional)</span><input className="input" name="website" /></label>
              <button type="submit" className="btn btn-p" style={{ alignSelf: "start" }}>Send application</button>
              <p className="form-note" style={{ margin: 0 }}>Preview: this form doesn&apos;t send anything yet.</p>
            </PreviewForm>
          </div>
        </section>
        <Faq items={PARTNERS_FAQ} />
      </main>
      <SiteFooter />
    </>
  );
}
