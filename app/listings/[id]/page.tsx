import type { Metadata } from "next";
import Link from "next/link";
import { Pic } from "@/components/Pic";
import { notFound } from "next/navigation";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { JsonLd } from "@/components/JsonLd";
import { LISTINGS, listingById } from "@/lib/listings";
import { breadcrumbs, localBusiness } from "@/lib/schema";
import { pageMeta } from "@/lib/seo";

type Props = { params: Promise<{ id: string }> };

export const dynamicParams = false;
export function generateStaticParams() {
  return LISTINGS.map((l) => ({ id: l.id }));
}

const place = (city: string) => (city ? `${city}, Michigan` : "Michigan");

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const l = listingById((await params).id);
  if (!l) return {};
  const url = `/listings/${l.id}`;
  const description = `${l.name} in ${place(l.city)}. ${l.category}. Find it and more like it on Sheetah.`;
  return pageMeta({ title: l.city ? `${l.name}, ${l.city}` : l.name, description, path: url });
}

export default async function ListingPage({ params }: Props) {
  const l = listingById((await params).id);
  if (!l) notFound();
  const nearby = LISTINGS.filter((o) => o.id !== l.id && o.city === l.city).slice(0, 6);
  // Featured partners will pass their extra details (website, profiles, hours,
  // crystal ratings) as the second argument once claimed listings are stored.
  const schema = [
    localBusiness(l),
    breadcrumbs([
      ["Michigan directory", "/listings"],
      [l.name, `/listings/${l.id}`],
    ]),
  ];
  return (
    <>
      <SiteHeader current="/listings" />
      <JsonLd data={schema} />
      <main id="main" className="wrap section-tight">
        <p className="small"><Link href="/listings">← Michigan directory</Link></p>
        <div className="grid g2" style={{ alignItems: "start", marginTop: 16 }}>
          <div className="stack">
            <figure style={{ margin: 0 }}>
              <Pic hints={[l.category, l.name]} alt="" eager className="photo" style={{ borderRadius: 16, aspectRatio: "16 / 9" }} />
              <figcaption className="photo-note">A stock photo, not {l.name}. They can add their own photos once they claim this listing.</figcaption>
            </figure>
            <p className="eb">{l.category}</p>
            <h1 className="h2">{l.name}</h1>
            <p className="lede" style={{ marginTop: 8 }}>{place(l.city)}</p>
            {l.phone && (
              <p style={{ margin: 0 }}>
                Phone: <a href={`tel:${l.phone.replace(/[^0-9+]/g, "")}`}>{l.phone}</a>
              </p>
            )}
          </div>
          <section aria-labelledby="claim-h" className="card card-pad stack">
            <span className="badge badge-pink" style={{ alignSelf: "start" }}>Unclaimed</span>
            <h2 id="claim-h" className="ct">Is this your business?</h2>
            <p className="small" style={{ margin: 0 }}>Claim it for free to add photos, hours, specialties and a link to book.</p>
            <Link href={`/partners/claim?listing=${encodeURIComponent(l.id)}`} className="btn btn-p btn-sm" style={{ alignSelf: "start" }}>
              Claim this listing
            </Link>
          </section>
        </div>
        {nearby.length > 0 && (
          <section aria-labelledby="near-h" style={{ marginTop: 56 }}>
            <h2 id="near-h" className="ct">More in {l.city}</h2>
            <ul className="ls thumb-list" style={{ marginTop: 16 }}>
              {nearby.map((o) => (
                <li key={o.id}>
                  <Link href={`/listings/${o.id}`}>
                    <Pic hints={[o.category, o.name]} alt="" sizes="64px" />
                    <span className="tl">{o.name}<span className="small">{o.category}</span></span>
                  </Link>
                </li>
              ))}
            </ul>
            <p className="photo-note">Stock photos, picked by kind of place, until each one adds its own.</p>
          </section>
        )}
      </main>
      <SiteFooter />
    </>
  );
}
