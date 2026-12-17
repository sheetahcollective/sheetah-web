import { Pic } from "@/components/Pic";
import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";
import Link from "next/link";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { LISTINGS, LISTING_CATEGORIES, LISTING_CITIES } from "@/lib/listings";
import { Faq } from "@/components/Faq";
import { LISTINGS_FAQ } from "@/lib/faqs";
import { PARTNERS } from "@/lib/sample/partners";
import { keywordBySlug } from "@/lib/keywords";
import { CrystalRating } from "@/components/CrystalRating";

// Dec 17 (Mary): "be sure to add lodging, retreats, and products". The
// directory below is public Michigan listings; these are Sheetah's own
// (sample) retreats, places to stay and shops that ship, kept apart from it.
const EXTRAS = PARTNERS.filter((p) => p.kind === "Retreat" || p.kind === "Lodging" || (p.ships?.length ?? 0) > 0);
const EXTRA_LABEL = (k: string, ships: boolean) =>
  k === "Retreat" ? "Retreat" : k === "Lodging" ? "Place to stay" : ships ? "Shop · ships anywhere in the U.S." : k;

export const metadata: Metadata = pageMeta({
  title: "Michigan directory",
  description: "Sound healers, reiki practitioners, yoga studios, massage, psychics, retreats, places to stay and metaphysical shops across Michigan, in one free directory.",
  path: "/listings",
});

type Props = { searchParams: Promise<{ city?: string; category?: string }> };

export default async function ListingsPage({ searchParams }: Props) {
  const { city = "", category = "" } = await searchParams;
  const shown = LISTINGS.filter((l) => (!city || l.city === city) && (!category || l.category === category));

  return (
    <>
      <SiteHeader current="/listings" />
      <main id="main">
        <section className="sand">
          <div className="wrap section-tight">
            <p className="eb">Michigan first</p>
            <h1 className="h2" style={{ marginTop: 12 }}>The Michigan directory.</h1>
            <p className="lede">
              Practitioners, studios, retreats, places to stay and shops across Michigan. Is one of these yours? Claim it for free to add your photos, hours and
              specialties.
            </p>
          </div>
        </section>
        <section aria-labelledby="extras-h" className="wrap section-tight" style={{ paddingBottom: 0 }}>
          <div className="row between">
            <h2 id="extras-h" className="h3" style={{ margin: 0 }}>Run away for the weekend (or just shop)</h2>
            <span className="badge badge-sample">Sample</span>
          </div>
          <p className="small" style={{ margin: "8px 0 16px" }}>
            Retreats worth the drive, beds that feel like a hug, and shops that ship anywhere in the U.S.
          </p>
          <div className="grid g3">
            {EXTRAS.map((p) => {
              const k = keywordBySlug(p.practices[0]);
              return (
                <article key={p.id} className="card card-pad stack" style={{ gap: 8 }}>
                  <Pic hints={p.kind === "Shop" ? [p.why, p.name, p.kind] : [p.kind, p.name, p.why]} className="photo" style={{ borderRadius: 10, marginBottom: 4 }} />
                  <p className="eb">{EXTRA_LABEL(p.kind, !!p.ships?.length)}</p>
                  <h3 className="ct" style={{ margin: 0 }}>{p.name}</h3>
                  <p className="small" style={{ margin: 0 }}>{p.city}, MI · {p.why}</p>
                  <CrystalRating value={p.rating} count={p.ratingCount} />
                  <div className="row between" style={{ marginTop: 8 }}>
                    <span className="badge badge-verified">Sheetah Verified</span>
                    {k && <Link href={`/search?q=${encodeURIComponent(k.label)}`} className="btn btn-s btn-sm">See more like this</Link>}
                  </div>
                </article>
              );
            })}
          </div>
        </section>
        <div className="wrap section-tight">
          {LISTINGS.length === 0 ? (
            <div className="card card-pad stack">
              <h2 className="h3">The directory is being put together.</h2>
              <p style={{ margin: 0 }}>
                Michigan listings appear here once the list is ready. Run a business?{" "}
                <Link href="/partners#apply">Apply to join</Link> and you&apos;ll be among the first.
              </p>
            </div>
          ) : (
            <>
              <form method="get" className="row" style={{ alignItems: "end", marginBottom: 24 }} aria-label="Filter the directory">
                <label className="field" style={{ flex: "1 1 220px" }}>
                  <span>City</span>
                  <select className="input" name="city" defaultValue={city}>
                    <option value="">All cities</option>
                    {LISTING_CITIES.map((c) => (
                      <option key={c} value={c}>{c}</option>
                    ))}
                  </select>
                </label>
                <label className="field" style={{ flex: "1 1 220px" }}>
                  <span>Category</span>
                  <select className="input" name="category" defaultValue={category}>
                    <option value="">All categories</option>
                    {LISTING_CATEGORIES.map((c) => (
                      <option key={c} value={c}>{c}</option>
                    ))}
                  </select>
                </label>
                <button type="submit" className="btn btn-p">Filter</button>
                {(city || category) && <Link href="/listings" className="btn btn-s">Clear</Link>}
              </form>
              <p className="eb" style={{ marginBottom: 4 }}>{shown.length} listings</p>
              <p className="photo-note" style={{ marginBottom: 12 }}>Stock photos, picked by kind of place, until each business adds its own.</p>
              <div className="grid g3">
                {shown.map((l) => (
                  <article key={l.id} className="card card-pad stack" style={{ gap: 8 }}>
                    <Pic hints={[l.name, l.category]} alt="" sizes="(max-width: 700px) 100vw, 400px" className="photo" style={{ borderRadius: 10, marginBottom: 4 }} />
                    <p className="eb">{l.category || "Woobeing"}</p>
                    <h2 className="ct"><Link href={`/listings/${l.id}`}>{l.name}</Link></h2>
                    <p className="small" style={{ margin: 0 }}>
                      {l.city}
                      {l.phone ? (
                        <>
                          {" · "}
                          <a href={`tel:${l.phone.replace(/[^0-9+]/g, "")}`}>{l.phone}</a>
                        </>
                      ) : null}
                    </p>
                    <div className="row between" style={{ marginTop: 8 }}>
                      <span className="badge badge-pink">Unclaimed</span>
                      <Link href={`/partners/claim?listing=${encodeURIComponent(l.id)}`} className="btn btn-s btn-sm">
                        Claim this listing
                      </Link>
                    </div>
                  </article>
                ))}
              </div>
            </>
          )}
        </div>
        <Faq items={LISTINGS_FAQ} />
      </main>
      <SiteFooter />
    </>
  );
}
