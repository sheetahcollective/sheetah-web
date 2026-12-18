import type { Metadata } from "next";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { Pic } from "@/components/Pic";
import type { Pic as PicName } from "@/lib/images";

// Mary, Dec 18: show each business's own photo when the search service sends one.
// Only when it doesn't, fall back to a Sheetah photo for that kind of place, and never
// repeat a fallback photo within one list (so ten sound baths don't share one picture).
// `photo` is the service's own image address (none yet: no key, so every card here is a
// fallback). `pic` is the kind of place, used to pick the fallback.
const POOL: Record<string, PicName[]> = {
  "sound-bath": ["sound-bath", "meditation", "breathwork", "studio", "energy", "retreat"],
  crystals: ["crystals", "products", "tarot", "stones", "candle", "herbs"],
  retreat: ["retreat", "lodging", "meditation", "studio", "candle", "tea"],
};
const KIND_POOL: Partial<Record<PicName, string>> = {
  "sound-bath": "sound-bath", meditation: "retreat", breathwork: "sound-bath", studio: "retreat", energy: "sound-bath",
  crystals: "crystals", tarot: "crystals", products: "crystals", herbs: "crystals", stones: "crystals",
  retreat: "retreat", lodging: "retreat", yoga: "retreat", candle: "retreat",
};
type Thumb = { src?: string; pic: PicName };
function thumbs<T extends { photo?: string; pic: PicName }>(items: T[]): Thumb[] {
  const used = new Set<PicName>();
  return items.map((it) => {
    if (it.photo) return { src: it.photo, pic: it.pic };
    const pool = [it.pic, ...(POOL[KIND_POOL[it.pic] ?? ""] ?? [])];
    const pick = pool.find((x) => !used.has(x)) ?? it.pic;
    used.add(pick);
    return { pic: pick };
  });
}
function Thumbnail({ t }: { t: Thumb }) {
  // eslint-disable-next-line @next/next/no-img-element -- the service's own image, shown as sent
  if (t.src) return <img src={t.src} alt="" className="pic thumb" loading="lazy" referrerPolicy="no-referrer" />;
  return <Pic pic={t.pic} className="thumb" sizes="96px" />;
}

// Preview only (Dec 18, 2026), not on the live site. Two ways real results
// could fill Ask Sheetah outside Michigan, side by side: a web search (Brave)
// and a places database (Foursquare).
// Mary asked to see what
// real web results would look like on Sheetah outside Michigan before she
// picks a search service. These are real public pages for Austin, TX, found
// by a general web search on Dec 18 (Brave's own search page refuses
// automated reads, so its exact order may differ). Titles and links are the
// pages' own; the one-line notes are ours. A web search API like Brave's
// returns a title, a link and the page's short description, not an address,
// hours or photos.

export const metadata: Metadata = {
  title: "Preview: real results for Austin, web search vs places",
  robots: { index: false, follow: false },
};

type Pick = { kind: string; site: string; name: string; url: string; note: string; pic: PicName; photo?: string };
type Ask = { asked: string; picks: Pick[] };

const ASKS: Ask[] = [
  {
    asked: "sound bath near me",
    picks: [
      { kind: "Event", site: "luma.com", name: "Restorative Sound Bath at Gevity", url: "https://luma.com/gevity-fhds", note: "A restorative sound bath at Gevity, a wellness club in north Austin.", pic: "sound-bath" },
      { kind: "Event", site: "eventbrite.com", name: "Sound 101 in the Salt Cave", url: "https://www.eventbrite.com/e/sound-101-in-the-salt-cave-tickets-1553299924889", note: "An intro to sound healing, held in a salt cave.", pic: "studio" },
      { kind: "Event", site: "eventbrite.com", name: "Nervous System Balancing Sound Bath", url: "https://www.eventbrite.com/e/nervous-system-balancing-sound-bath-tickets-1357430945499", note: "A sound bath built around settling your nervous system.", pic: "breathwork" },
      { kind: "Event", site: "austin.culturemap.com", name: "Tom Montagliano's Immersive Sound Bath", url: "https://austin.culturemap.com/eventdetail/tom-montaglianos-immersive-sound-bath", note: "An immersive sound bath listed on a local Austin events calendar.", pic: "meditation" },
      { kind: "Group", site: "meetup.com", name: "Sound Bath Meditation ATX", url: "https://www.meetup.com/sound-bath-meditation-atx/events/308018168", note: "A local meetup group that holds regular sound bath meditations.", pic: "retreat" },
    ],
  },
  {
    asked: "holistic fairs in my area",
    picks: [
      { kind: "Event", site: "eventbrite.com", name: "Metaphysical and Holistic Life Expo, Austin", url: "https://www.eventbrite.com/e/metaphysical-and-holistic-life-expo-austin-tickets-1977154051993", note: "A metaphysical and holistic expo in Austin, with tickets on its page.", pic: "crystals" },
      { kind: "Event listing", site: "cantonfair.net", name: "Body Mind Spirit Expo Austin 2027", url: "https://www.cantonfair.net/event/21468-body-mind-spirit-expo-austin", note: "A fair directory's page for the 2027 Body Mind Spirit Expo in Austin.", pic: "tarot" },
      { kind: "Event listing", site: "cantonfair.net", name: "Austin Metaphysical & Holistic Life Expo 2027", url: "https://www.cantonfair.net/event/23148-austin-metaphysical-holistic-life-expo", note: "The same fair directory's page for next year's Austin expo.", pic: "products" },
      { kind: "Event", site: "communityimpact.com", name: "Holistic Wellness Market", url: "https://communityimpact.com/austin/calendar/holistic-wellness-market-cmx3jp03h0mmk01mhhhijwnm7/", note: "A holistic wellness market on a local Austin news calendar.", pic: "herbs" },
    ],
  },
  {
    asked: "silent retreats",
    picks: [
      { kind: "Retreat list", site: "bookretreats.com", name: "Silent retreats near Austin", url: "https://www.bookretreats.com/s/yoga-retreats/silent-retreats/austin", note: "A booking site's list of silent retreats around Austin.", pic: "retreat" },
      { kind: "Retreat", site: "retreat.guru", name: "One Day Silent Retreat", url: "https://retreat.guru/events/12657-254/one-day-silent-retreat-january-30", note: "A one-day silent retreat on a retreat booking site.", pic: "meditation" },
      { kind: "Retreat", site: "retreat.guru", name: "3-Day Silent Retreat", url: "https://retreat.guru/events/12657-315/3-day-silent-retreat-february-5", note: "A three-day silent retreat from the same host.", pic: "lodging" },
      { kind: "Retreat list", site: "bookretreats.com", name: "Stillness retreats near Austin", url: "https://www.bookretreats.com/s/meditation-retreats/stillness-retreats/austin", note: "A booking site's list of meditation and stillness retreats near Austin.", pic: "studio" },
    ],
  },
];

type Place = { name: string; category: string; address: string; about: string; website?: string; pic: PicName; photo?: string };

// Real Austin places, checked on Dec 18 against public listings and local news,
// shown the way Foursquare's free (Pro) fields come back: name, category,
// address and distance. Hours, photos, ratings, price and descriptions are
// Premium fields that cost extra, so they're left off. Categories and
// distances here are our rough stand-ins; Foursquare supplies its own.
const PLACES: Record<string, Place[]> = {
  "sound bath near me": [
    { name: "Bathe", category: "Bathhouse and spa", address: "2922 E Cesar Chavez St, Austin, TX", about: "about 2 mi", pic: "stones" /* website not confirmed, so it is left out */ },
    { name: "Gevity", category: "Gym and coworking", address: "104 E Highland Mall Blvd, Ste 125, Austin, TX", about: "about 5 mi", website: "https://www.livegevity.co/", pic: "yoga" },
  ],
  "holistic fairs in my area": [
    { name: "Crystal Works", category: "Metaphysical shop", address: "908 W 12th St, Ste A, Austin, TX", about: "about 1 mi", pic: "crystals" /* website not confirmed, so it is left out */ },
  ],
  "silent retreats": [
    { name: "Austin Zen Center", category: "Meditation center", address: "3014 Washington Square, Austin, TX", about: "about 3 mi", website: "https://austinzencenter.org/", pic: "meditation" },
    { name: "Appamada Zen Center", category: "Meditation center", address: "913 E 38th St, Austin, TX", about: "about 3 mi", website: "https://appamada.org/", pic: "candle" },
  ],
};

// Mary, Dec 18: show the website only (no address, phone, map or directions), so the
// clicks come through Sheetah. Places with no website are left out. Each link
// carries utm_source=sheetah so the business can see Sheetah sent the visit.
function tagged(url: string) {
  const u = new URL(url);
  u.searchParams.set("utm_source", "sheetah");
  u.searchParams.set("utm_medium", "referral");
  return u.toString();
}

const PLACE_NOTE: Record<string, string> = {
  "holistic fairs in my area": "Foursquare lists places, not events, so a fair search brings back shops and venues instead of the fair itself.",
};

export default function AustinPreview() {
  return (
    <>
      <SiteHeader current="/ask" />
      <main id="main" className="dark starfield">
        <div className="wrap section" style={{ maxWidth: 1080 }}>
          <span className="badge badge-sample">Preview</span>
          <h1 style={{ marginTop: 12 }}>Real results for Austin, TX, two ways</h1>
          <p style={{ maxWidth: 720 }}>
            Here&apos;s what Ask Sheetah&apos;s &ldquo;Found on the web&rdquo; picks would look like for someone in Austin,
            from a web search like Brave and from a places list like Foursquare. Both sit in Sheetah&apos;s own cards and
            colors. Only the small credit line at the bottom changes.
          </p>
          {ASKS.map((a, i) => (
            <section key={a.asked} aria-labelledby={`ask-${i}`} style={{ marginTop: 40 }}>
              <p className="eb" style={{ margin: 0 }}>You asked</p>
              <h2 id={`ask-${i}`} style={{ margin: "4px 0 14px" }}>&ldquo;{a.asked}&rdquo; in Austin, TX</h2>
              <div className="grid" style={{ gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 380px), 1fr))", gap: 20, alignItems: "start" }}>
                <div className="card card-pad web-picks" style={{ color: "var(--ink)" }}>
                  <div className="row between">
                    <h3 className="ct" style={{ margin: 0 }}>Found on the web</h3>
                    <span className="badge badge-sample">Web search</span>
                  </div>
                  <p className="small" style={{ margin: "6px 0 0" }}>
                    Near Austin, TX. I haven&apos;t checked these myself, so there&apos;s no booking or crystal rating here. Go by their own site.
                  </p>
                  <ul className="ls" style={{ marginTop: 12 }}>
                    {a.picks.map((p, j, all) => (
                      <li key={p.url} className="web-pick with-thumb">
                        <Thumbnail t={thumbs(all)[j]} />
                        <div>
                        <p className="eb" style={{ fontSize: 9.5, margin: 0 }}>{p.kind} · {p.site}</p>
                        <strong style={{ display: "block" }}>{p.name}</strong>
                        <p className="small" style={{ margin: "2px 0 0" }}>{p.note}</p>
                        <a href={tagged(p.url)} target="_blank" rel="noopener nofollow" className="visit">Visit their site</a>
                        </div>
                      </li>
                    ))}
                  </ul>
                  <p className="small" style={{ margin: "14px 0 0", opacity: 0.75 }}>Powered by Brave</p>
                </div>
                <div className="card card-pad web-picks" style={{ color: "var(--ink)" }}>
                  <div className="row between">
                    <h3 className="ct" style={{ margin: 0 }}>Found nearby</h3>
                    <span className="badge badge-sample">Places list</span>
                  </div>
                  <p className="small" style={{ margin: "6px 0 0" }}>
                    Near Austin, TX. I haven&apos;t checked these myself, so there&apos;s no booking or crystal rating here. Go by their own site.
                  </p>
                  {PLACE_NOTE[a.asked] && <p className="small" style={{ margin: "8px 0 0", fontStyle: "italic" }}>{PLACE_NOTE[a.asked]}</p>}
                  {(PLACES[a.asked] ?? []).filter((p) => p.website).length === 0 ? (
                    <p className="small" style={{ margin: "12px 0 0" }}>Nothing nearby with its own website turned up. I&apos;d rather tell you that than guess.</p>
                  ) : (
                  <ul className="ls" style={{ marginTop: 12 }}>
                    {(PLACES[a.asked] ?? []).filter((p) => p.website).map((p, j, all) => (
                      <li key={p.name} className="web-pick with-thumb">
                        <Thumbnail t={thumbs(all)[j]} />
                        <div>
                        <p className="eb" style={{ fontSize: 9.5, margin: 0 }}>{p.category} · {p.about}</p>
                        <strong style={{ display: "block" }}>{p.name}</strong>
                        <a href={tagged(p.website!)} target="_blank" rel="noopener nofollow" className="visit">Visit their site</a>
                        </div>
                      </li>
                    ))}
                  </ul>
                  )}
                  <p className="small" style={{ margin: "14px 0 0", opacity: 0.75 }}>
                    Hours and ratings cost extra on Foursquare, so they&apos;re left off.
                  </p>
                  <p className="small" style={{ margin: "6px 0 0", opacity: 0.75 }}>Powered by Foursquare</p>
                </div>
              </div>
            </section>
          ))}
          <p className="small" style={{ marginTop: 36, maxWidth: 720 }}>
            Distances are rough, from downtown Austin. The live version works them out from where you are. Each place shows its website only, with no address, phone number, map or directions, and places without a website are left out. Live, each result shows the business&apos;s own photo when the search service sends one. When it doesn&apos;t, Sheetah fills in one of its own photos for that kind of place, never the same one twice in a list. There&apos;s no search key yet, so every picture here is one of those stand-ins.
          </p>
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
