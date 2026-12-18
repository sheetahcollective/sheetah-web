import { Pic } from "@/components/Pic";
import type { Metadata } from "next";
import Link from "next/link";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { SearchForm } from "@/components/SearchForm";
import { KEYWORDS, KEYWORD_GROUPS, matchKeyword, suggestKeywords } from "@/lib/keywords";
import { runSearch } from "@/lib/search/provider";
import { listingsForKeyword } from "@/lib/listings";
import { Faq } from "@/components/Faq";
import { SEARCH_FAQ } from "@/lib/faqs";
import { bundleFor } from "@/lib/sample/catalog";
import { BundleCard } from "@/components/BundleCard";
import { JoinPrompt } from "@/components/JoinPrompt";
import { SaveButton } from "@/components/SaveButton";
import { eventsFor, placeLabel } from "@/lib/events";
import { formatWhen } from "@/lib/events/core";
import { inMichigan, parsePlace } from "@/lib/place";
import { PARTNERS } from "@/lib/sample/partners";
import { itemById, productsFor } from "@/lib/sample/catalog";
import { CrystalRating } from "@/components/CrystalRating";
import { Waitlist } from "@/components/Waitlist";
import { WebThumb } from "@/components/WebThumb";
import { thumbsFor, tagged } from "@/lib/search/thumbs";

type Props = { searchParams: Promise<{ q?: string; where?: string }> };

export async function generateMetadata({ searchParams }: Props): Promise<Metadata> {
  const { q = "" } = await searchParams;
  const keyword = matchKeyword(q);
  if (!q) {
    return {
      title: "Search",
      description: "Search sound baths, reiki, tarot, breathwork, moon circles and more, anywhere in the U.S.",
      alternates: { canonical: "/search" },
    };
  }
  // Result pages for a typed search stay out of the index; the plain search page is indexed.
  return {
    title: keyword ? `${keyword.label} near you` : "Search",
    description: keyword ? `Find ${keyword.label.toLowerCase()} near you on Sheetah.` : undefined,
    alternates: { canonical: "/search" },
    robots: { index: false, follow: true },
  };
}

export default async function SearchPage({ searchParams }: Props) {
  const { q = "", where = "" } = await searchParams;
  const keyword = matchKeyword(q);
  const response = keyword ? await runSearch(keyword, where.trim()) : null;
  const suggestions = !keyword && q ? suggestKeywords(q) : [];
  const directory = keyword ? listingsForKeyword(keyword).slice(0, 6) : [];
  const events = keyword ? eventsFor(keyword, 3) : [];
  // Dec 17: outside Michigan, show Michigan partners who meet online and the waitlist
  const place = parsePlace(where);
  const outside = !!place && !inMichigan(place);
  const online = keyword && outside ? PARTNERS.filter((p) => p.online && p.practices.includes(keyword.slug)) : [];
  // Dec 17 (Mary): retreats and stays are trips, so Michigan ones show for everyone;
  // things to buy ship anywhere in the U.S. from shops Sheetah has checked.
  const isTrip = !!keyword && (keyword.group === "Retreats" || keyword.group === "Lodging");
  const trips = keyword && isTrip && outside ? PARTNERS.filter((p) => p.inPerson && p.groups.includes(keyword.group)) : [];
  const shopItems = keyword?.group === "Products" ? productsFor(keyword.slug, keyword.group, 3) : [];
  const live = response?.mode === "live";
  // Live web results: the business's own photo first, a Sheetah photo (never repeated) when none
  const thumbs = live && response ? thumbsFor(response.results, keyword?.slug) : [];

  return (
    <>
      <SiteHeader current="/search" />
      <main id="main">
        <section className="sand">
          <div className="wrap section-tight">
            <h1 className="h2" style={{ marginBottom: 24 }}>
              {keyword ? <>{keyword.label}{where ? <> near {where}</> : null}</> : "Search woobeing anywhere in the U.S."}
            </h1>
            <SearchForm q={keyword ? keyword.label : q} where={where} compact />
          </div>
        </section>

        <div className="wrap section-tight">
          {response && (
            <>
              {response.mode === "sample" && (
                <div className="card card-pad" role="note" style={{ background: "#FFF8DC", borderColor: "#E8D48A", marginBottom: 24 }}>
                  <strong>These are sample results.</strong> Live, real-time results switch on once the search provider is connected. Nothing below
                  is a real business.
                </div>
              )}
              <div className="row between" style={{ marginBottom: 16 }}>
                <p className="eb">{response.results.length} results · ranked by fit, not by who paid</p>
                {live && response.provider === "brave" && <p className="small" style={{ margin: 0 }}>Found with Brave Search</p>}
              </div>
              <ol className="ls" style={{ listStyle: "none" }} aria-label="Results">
                {response.results.map((r, i) => (
                  <li key={r.id} style={{ borderTop: "1px solid var(--line)" }}>
                    <div className="result" style={{ paddingLeft: 0, paddingRight: 0 }}>
                      {live ? (
                        <span className="photo" style={{ borderRadius: 8, overflow: "hidden", display: "block" }}><WebThumb t={thumbs[i]} /></span>
                      ) : (
                        <Pic hints={[r.name, r.kind, r.blurb, r.keyword]} className="photo" style={{ borderRadius: 8 }} />
                      )}
                      <div style={{ minWidth: 0 }}>
                        <p className="eb" style={{ fontSize: 9.5 }}>{r.site ?? r.kind} · {r.keyword}</p>
                        <h2 className="ct">{r.name}</h2>
                        <p className="small" style={{ margin: 0 }}>{r.blurb} {r.distance ? `· ${r.distance}` : ""}</p>
                        {r.website && (
                          <a className="visit" href={tagged(r.website)} target="_blank" rel="noopener nofollow">Visit their site</a>
                        )}
                      </div>
                      <div className="stack" style={{ gap: 8, alignItems: "end" }}>
                        {response.mode === "sample" ? <span className="badge badge-sample">Sample</span> : null}
                        <SaveButton name={r.name} />
                      </div>
                    </div>
                  </li>
                ))}
              </ol>

              <div style={{ marginTop: 32 }}>
                {shopItems.length > 0 ? (
                  <BundleCard
                    bundle={{ products: shopItems }}
                    title="From shops I've checked"
                    intro="Michigan shops I've checked myself. They ship anywhere in the U.S. Add one, or add all as a bundle."
                  />
                ) : (
                  <BundleCard
                    bundle={outside ? { products: bundleFor(keyword!.group).products } : bundleFor(keyword!.group)}
                    title={`Goes with ${keyword!.label.toLowerCase()}`}
                    intro={
                      outside
                        ? "A few things to bring home, from Michigan shops I've checked. They ship anywhere in the U.S."
                        : "One experience and a few things to bring home. Add any one, or add all as a bundle."
                    }
                  />
                )}
              </div>

              {online.length > 0 && (
                <aside aria-labelledby="online-h" className="card card-pad" style={{ marginTop: 24 }}>
                  <div className="row between">
                    <h2 id="online-h" className="ct">Michigan partners who meet online</h2>
                    <span className="badge badge-sample">Sample</span>
                  </div>
                  <p className="small" style={{ margin: "8px 0 12px" }}>
                    I&apos;ve checked these myself, and they see people anywhere in the U.S. over video.
                  </p>
                  <ul className="ls">
                    {online.map((p) => {
                      const item = itemById(p.online!);
                      return (
                        <li key={p.id} className="row between" style={{ gap: 12, alignItems: "center" }}>
                          <span>
                            <strong>{p.name}</strong> <span className="badge badge-verified">Sheetah Verified</span>
                            <span className="small" style={{ display: "block" }}>{item?.name} · {item?.detail}</span>
                          </span>
                          <CrystalRating value={p.rating} count={p.ratingCount} />
                        </li>
                      );
                    })}
                  </ul>
                  <p className="small" style={{ margin: "12px 0 0" }}><Link href={`/ask`}>Book one through Ask Sheetah</Link></p>
                </aside>
              )}

              {trips.length > 0 && (
                <aside aria-labelledby="trips-h" className="card card-pad" style={{ marginTop: 24 }}>
                  <div className="row between">
                    <h2 id="trips-h" className="ct">Michigan ones worth the trip</h2>
                    <span className="badge badge-sample">Sample</span>
                  </div>
                  <p className="small" style={{ margin: "8px 0 12px" }}>
                    I&apos;ve checked these myself. A few nights away can be worth the drive or the flight.
                  </p>
                  <ul className="ls">
                    {trips.map((p) => {
                      const item = itemById(p.inPerson!);
                      return (
                        <li key={p.id} className="row between" style={{ gap: 12, alignItems: "center" }}>
                          <span>
                            <strong>{p.name}</strong> <span className="badge badge-verified">Sheetah Verified</span>
                            <span className="small" style={{ display: "block" }}>{p.city}, MI · {item?.name} · {item?.detail}</span>
                          </span>
                          <CrystalRating value={p.rating} count={p.ratingCount} />
                        </li>
                      );
                    })}
                  </ul>
                  <p className="small" style={{ margin: "12px 0 0" }}><Link href={`/ask`}>Book one through Ask Sheetah</Link></p>
                </aside>
              )}

              {events.length > 0 && !outside && (
                <aside aria-labelledby="events-h" className="card card-pad" style={{ marginTop: 24 }}>
                  <div className="row between">
                    <h2 id="events-h" className="ct">Coming up in Michigan</h2>
                    {events.some((e) => e.sample) && <span className="badge badge-sample">Sample</span>}
                  </div>
                  <ul className="ls" style={{ marginTop: 12 }}>
                    {events.map((e) => (
                      <li key={e.id}>
                        <Link href={`/events/${e.id}`}>
                          {e.title}
                          <span className="small">{formatWhen(e)} · {placeLabel(e)}</span>
                        </Link>
                      </li>
                    ))}
                  </ul>
                  <p className="small" style={{ margin: "12px 0 0" }}><Link href="/events">All Michigan events</Link></p>
                </aside>
              )}

              <div style={{ marginTop: 24 }}>
                <JoinPrompt reason="search" />
              </div>

              {outside && (
                <div style={{ marginTop: 24 }}>
                  <Waitlist where={place!.label} />
                </div>
              )}

              {!outside && <aside aria-labelledby="featured-h" className="card card-pad" style={{ marginTop: 40 }}>
                <div className="row between">
                  <h2 id="featured-h" className="ct">Featured in Michigan</h2>
                  <span className="badge badge-pink">Kept apart from results</span>
                </div>
                <p className="small" style={{ margin: "8px 0 16px" }}>
                  Featured businesses and sponsored spots never mix into the ranked results above. Sponsored spots are always labeled as an ad.
                </p>
                {directory.length ? (
                  <ul className="ls">
                    {directory.map((l) => (
                      <li key={l.id}>
                        <Link href={`/listings/${l.id}`}>{l.name} · {l.city}</Link>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p className="small" style={{ margin: 0 }}>No featured businesses for {keyword?.label.toLowerCase()} yet.</p>
                )}
              </aside>}

              <p className="small" style={{ marginTop: 24 }}>
                Can&apos;t find the right one? <Link href="/ask">Tell Sheetah what you need</Link>.
              </p>
            </>
          )}

          {!response && q && (
            <div className="stack" style={{ gap: 16 }}>
              <h2 className="h3">Sheetah searches a set list of woobeing words, and “{q}” isn&apos;t on it yet.</h2>
              {suggestions.length > 0 && (
                <>
                  <p style={{ margin: 0 }}>Did you mean one of these?</p>
                  <div className="chips">
                    {suggestions.map((k) => (
                      <Link key={k.slug} className="chip" href={`/search?q=${encodeURIComponent(k.label)}${where ? `&where=${encodeURIComponent(where)}` : ""}`}>
                        {k.label}
                      </Link>
                    ))}
                  </div>
                </>
              )}
              <p className="small">Or <Link href="/ask">tell me how you feel</Link> and I&apos;ll pick for you.</p>
            </div>
          )}

          <section aria-labelledby="all-h" style={{ marginTop: 56 }}>
            <h2 id="all-h" className="h3">Everything you can search</h2>
            <div className="grid g3" style={{ marginTop: 24 }}>
              {KEYWORD_GROUPS.map((g) => (
                <div key={g}>
                  <p className="eb" style={{ marginBottom: 8 }}>{g}</p>
                  <div className="chips">
                    {KEYWORDS.filter((k) => k.group === g).map((k) => (
                      <Link
                        key={k.slug}
                        className={`chip${keyword?.slug === k.slug ? " on" : ""}`}
                        href={`/search?q=${encodeURIComponent(k.label)}${where ? `&where=${encodeURIComponent(where)}` : ""}`}
                      >
                        {k.label}
                      </Link>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </section>
        </div>
        {!q && <Faq items={SEARCH_FAQ} />}
      </main>
      <SiteFooter />
    </>
  );
}
