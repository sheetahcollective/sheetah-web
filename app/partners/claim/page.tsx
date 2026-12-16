import type { Metadata } from "next";
import Link from "next/link";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { PreviewForm } from "@/components/PreviewForm";
import { listingById } from "@/lib/listings";

// Signed-in and form pages stay out of search, even after launch.
export const metadata: Metadata = { title: "Claim your listing", robots: { index: false, follow: false } };

type Props = { searchParams: Promise<{ listing?: string }> };

export default async function ClaimPage({ searchParams }: Props) {
  const { listing: id } = await searchParams;
  const listing = listingById(id);

  return (
    <>
      <SiteHeader />
      <main id="main" className="wrap section" style={{ maxWidth: 760 }}>
        <p className="eb">Free, always</p>
        <h1 className="h2" style={{ marginTop: 12 }}>Claim {listing ? listing.name : "your listing"}.</h1>
        <p className="lede">
          Claiming is free. Once we&apos;ve checked it&apos;s yours, you can add photos, hours and specialties, and see who&apos;s finding you.
        </p>
        {listing && (
          <div className="card card-pad" style={{ marginTop: 24 }}>
            <p className="eb">{listing.category}</p>
            <p className="ct">{listing.name}</p>
            <p className="small" style={{ margin: 0 }}>{listing.city}</p>
          </div>
        )}
        <PreviewForm
          label="Claim this listing"
          className="card card-pad stack"
          style={{ gap: 16, marginTop: 24 }}
          done="Thanks. Claiming is a preview for now, so nothing was sent or saved."
        >
          <input type="hidden" name="listing" value={listing?.id ?? ""} />
          <label className="field"><span>Your name</span><input className="input" name="name" required autoComplete="name" /></label>
          <label className="field"><span>Your role</span><input className="input" name="role" placeholder="Owner, practitioner, manager…" required /></label>
          <label className="field"><span>Email</span><input className="input" type="email" name="email" required autoComplete="email" /></label>
          <label className="field"><span>Business phone</span><input className="input" type="tel" name="phone" autoComplete="tel" /></label>
          <button type="submit" className="btn btn-p" style={{ alignSelf: "start" }}>Claim it</button>
          <p className="form-note" style={{ margin: 0 }}>Preview: this form doesn&apos;t send anything yet.</p>
        </PreviewForm>
        <p className="small" style={{ marginTop: 24 }}><Link href="/listings">← Back to the directory</Link></p>
      </main>
      <SiteFooter />
    </>
  );
}
