"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { bundleFor, itemById, money } from "@/lib/sample/catalog";
import { BundleCard } from "@/components/BundleCard";
import { CrystalRating } from "@/components/CrystalRating";
import { LocationBar } from "@/components/LocationBar";
import { Waitlist } from "@/components/Waitlist";
import { Pic } from "@/components/Pic";
import { addToCart, useCart } from "@/lib/cart";
import { usePlace } from "@/lib/usePlace";
import { inMichigan } from "@/lib/place";
import { keywordFor, planMatch, type PartnerMatch } from "@/lib/match";
import type { CatalogItem } from "@/lib/sample/catalog";
import type { SearchResponse } from "@/lib/search/types";
import { thumbsFor, tagged } from "@/lib/search/thumbs";
import { WebThumb } from "@/components/WebThumb";

const DOORS = [
  { id: "know", title: "I know what I want", line: "You've got a thing in mind. I'll find you the right one." },
  { id: "figure", title: "Help me figure it out", line: "You know how you feel, not what would fix it. That's most people." },
  { id: "look", title: "I'm just having a look", line: "No agenda. Fine by me." },
];

const FEELINGS = ["Can't switch off", "Can't sleep", "Stuck", "Grieving", "Curious", "Want to celebrate"];
const WHEN = ["Tonight", "This weekend", "Any time"];

export type AskEvent = { id: string; title: string; when: string; where: string; group: string; sample?: boolean };

export function AskSheetah({ events = [] }: { events?: AskEvent[] }) {
  const [door, setDoor] = useState("figure");
  const [feeling, setFeeling] = useState("");
  const [when, setWhen] = useState("Any time");
  const [text, setText] = useState("");
  const [asked, setAsked] = useState(false);
  const [thinking, setThinking] = useState(false);
  const [fromHome, setFromHome] = useState(false);
  const [editing, setEditing] = useState(false);
  const wordsRef = useRef<HTMLInputElement>(null);
  // "Change my words": open the full form and put the cursor in her words
  useEffect(() => {
    if (!editing) return;
    const el = wordsRef.current;
    el?.scrollIntoView({ block: "center" });
    el?.focus({ preventScroll: true });
  }, [editing]);
  const { place, ready } = usePlace();

  // Dec 17: the home page's ask box sends ?say=…; start the match with it
  useEffect(() => {
    const say = new URLSearchParams(window.location.search).get("say");
    if (say) {
      setText(say.slice(0, 200));
      setFromHome(true);
      setAsked(true);
      setThinking(true);
    }
  }, []);
  useEffect(() => {
    if (!thinking) return;
    const t = setTimeout(() => setThinking(false), 1100);
    return () => clearTimeout(t);
  }, [thinking]);

  const mi = inMichigan(place);
  const keyword = keywordFor(feeling, text);
  const plan = planMatch(keyword, mi);
  const said = feeling ? feeling.toLowerCase() : text ? `‘${text.trim().slice(0, 60)}’` : "you need a reset";
  const localEvents = mi ? events.filter((e) => e.group === keyword.group).slice(0, 3) : [];
  const first = plan.partners[0];
  const isTrip = plan.partners.some((m) => m.mode === "trip");
  // Dec 18 (Mary): outside Michigan, show what's near them first.
  const webFirst = !mi && !!place && !isTrip && plan.products.length === 0 && plan.wantWeb;
  const bundle = {
    experience: first ? itemById(first.experienceId) : undefined,
    products: bundleFor(keyword.group).products,
  };

  const defaultIntro = (
    <div>
      <h1 className="h2">
        Alright, babe. <em>What do you need?</em>
      </h1>
      <p className="lede" style={{ marginBottom: 8 }}>
        You don&apos;t have to know what it&apos;s called. Pick a door, answer two questions, and I&apos;ll match you with somebody
        who fits, near you or online, and tell you why. Every time. In Michigan, I&apos;ve checked them myself.
      </p>
    </div>
  );

  // Words that mean someone may be in danger. Then the only thing that matters is getting them to a person now.
  const danger = /suicid|kill myself|\bend (it all|my life)|want to die|don'?t want to (live|be here)|self.?harm|hurt myself|overdose/i.test(text);
  const dangerCard = (
    <div className="card card-pad stack" role="alert" style={{ color: "var(--ink)", gap: 8 }}>
      <p className="ct" style={{ fontSize: 22, margin: 0 }}>I&apos;m really glad you said something, babe.</p>
      <p style={{ margin: 0 }}>
        This is bigger than a match, and you deserve a real person right now. <strong>Call or text 988</strong> in the U.S. to reach the
        Suicide and Crisis Lifeline, any time. If you&apos;re in danger right now, call <strong>911</strong>.
      </p>
    </div>
  );

  const askForm = (
    <>
      <div className="grid g3" style={{ gap: 16 }} role="group" aria-label="Pick a door">
        {DOORS.map((d) => (
          <button key={d.id} type="button" className="door" aria-pressed={door === d.id} onClick={() => setDoor(d.id)}>
            <strong>{d.title}</strong>
            <span>{d.line}</span>
          </button>
        ))}
      </div>

      <form
        aria-label="Tell Sheetah what you need"
        onSubmit={(e) => {
          e.preventDefault();
          setAsked(true);
          setThinking(true);
        }}
        className="stack"
        style={{ gap: 24 }}
      >
        <fieldset>
          <legend>1. How are you feeling?</legend>
          <div className="chips ask-chips">
            {FEELINGS.map((f) => (
              <label key={f} className={`chip${feeling === f ? " on" : ""}`}>
                <input type="radio" name="feeling" value={f} checked={feeling === f} onChange={() => setFeeling(f)} className="sr-only" />
                {f}
              </label>
            ))}
          </div>
        </fieldset>
        <fieldset>
          <legend>2. When?</legend>
          <div className="chips ask-chips">
            {WHEN.map((w) => (
              <label key={w} className={`chip${when === w ? " on" : ""}`}>
                <input type="radio" name="when" value={w} checked={when === w} onChange={() => setWhen(w)} className="sr-only" />
                {w}
              </label>
            ))}
          </div>
        </fieldset>
        <fieldset>
          <legend>3. Where?</legend>
          <LocationBar tone="dark" />
        </fieldset>
        <label style={{ borderTop: "1px solid rgba(251,247,241,.42)", borderBottom: "1px solid rgba(251,247,241,.42)", padding: "16px 0" }}>
          <span className="sr-only">Anything else?</span>
          <input
            ref={wordsRef}
            type="text"
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="Or say it however it comes out. Messy counts."
            style={{ width: "100%", border: 0, background: "transparent", fontFamily: "var(--serif)", fontStyle: "italic", fontSize: 24, color: "var(--cream)" }}
          />
        </label>
        <div className="row">
          <button type="submit" className="btn btn-c">Match me</button>
          <span className="form-note" style={{ margin: 0 }}>Preview: these matches are samples. Nothing you type here is sent or saved.</span>
        </div>
        <p className="form-note" style={{ margin: 0 }}>
          If you&apos;re in danger or thinking about ending your life, call or text 988 in the U.S., or 911 in an emergency.
        </p>
      </form>
    </>
  );

  const results = (
    <>
      {asked && thinking && (
        <p className="thinking" role="status">
          Reading what you said… <span style={{ opacity: .7 }}>checking what&apos;s near you.</span>
        </p>
      )}

      {asked && !thinking && danger && dangerCard}
      {asked && !thinking && !danger && (
        <div className="stack" role="status" style={{ gap: 20 }}>
          <p style={{ margin: 0, fontStyle: "italic" }}>
            That&apos;s plenty. I can work with that.{" "}
            {plan.products.length > 0
              ? "These come from Michigan shops I've checked, and they ship anywhere in the U.S."
              : isTrip
                ? `I'm not in ${place?.label ?? "your area"} yet, but these Michigan ones are worth the trip. I found a few closer to home on the web too.`
                : mi
              ? "You're in Michigan, so these are partners I've checked, and you can book them here."
              : place
                ? `Here's what I found near ${place.label} on the web. The partners I've checked myself are in Michigan for now${plan.partners.length > 0 ? ", so the ones who meet online are below." : "."}`
                : "Tell me where you are and I'll look nearby too. Meanwhile, here's who can help you online."}
          </p>

          {webFirst && <WebPicks keywordSlug={keyword.slug} keywordLabel={keyword.label} where={place?.label ?? ""} ready={ready} />}

          {webFirst && plan.partners.length > 0 && (
            <h3 className="ct" style={{ margin: "8px 0 0" }}>Or meet a Michigan partner online</h3>
          )}

          {plan.partners.map((m, i) => (
            <PartnerCard key={m.partner.id} m={m} rate={[92, 86][i] ?? 80} said={said} when={when} keyword={keyword.label} />
          ))}

          {plan.products.map((item, i) => (
            <ProductCard key={item.id} item={item} rate={[94, 88, 82][i] ?? 80} said={said} first={i === 0} />
          ))}

          {plan.partners.length === 0 && plan.products.length === 0 && (
            <div className="card card-pad" style={{ color: "var(--ink)" }}>
              <p className="small" style={{ margin: 0 }}>
                None of my Michigan partners does {keyword.label.toLowerCase()} online yet. I&apos;d rather send you nothing than
                send you something wrong, so the picks {webFirst ? "above" : "below"} are from the web.
              </p>
            </div>
          )}

          {plan.products.length === 0 && (bundle.experience || bundle.products.length > 0) && (
            <BundleCard
              bundle={bundle}
              title="Pair it with"
              intro={
                bundle.experience
                  ? (isTrip ? "Book the stay and take a few things with you. Add one, or add all as a bundle." : "Book the session and take a few things home. Add one, or add all as a bundle.")
                  : "A few things to take home. They ship anywhere in the U.S."
              }
              bundleName="Sample match bundle"
            />
          )}

          {plan.wantWeb && !webFirst && <WebPicks keywordSlug={keyword.slug} keywordLabel={keyword.label} where={place?.label ?? ""} ready={ready} closer={isTrip} />}

          {localEvents.length > 0 && (
            <aside aria-labelledby="ask-events-h" className="card card-pad" style={{ color: "var(--ink)" }}>
              <div className="row between">
                <h3 id="ask-events-h" className="ct" style={{ margin: 0 }}>Coming up in Michigan</h3>
                {localEvents.some((e) => e.sample) && <span className="badge badge-sample">Sample</span>}
              </div>
              <ul className="ls thumb-list" style={{ marginTop: 12 }}>
                {localEvents.map((e) => (
                  <li key={e.id}>
                    <Link href={`/events/${e.id}`}>
                      <Pic hints={[e.title, e.group]} alt="" sizes="64px" />
                      <span className="tl">
                        {e.title}
                        <span className="small">{e.when} · {e.where}</span>
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </aside>
          )}

          {plan.waitlist && <Waitlist where={place?.label ?? ""} />}
        </div>
      )}
    </>
  );

  // Dec 17 (Mary): Match me on the home page lands here. Show her words and the
  // matches first, with a plain way back home and a way to change her words.
  if (fromHome && !editing) {
    return (
      <div className="stack" style={{ gap: 24 }}>
        <Link href="/" className="back-link">← Back to home</Link>
        <h1 className="h2" style={{ margin: 0 }}>
          {danger ? <>I hear you.</> : <>Here&apos;s who I&apos;d send you to, <em>babe.</em></>}
        </h1>
        <div className="ask-return">
          <p className="ask-said">
            You said <em>“{text || "…"}”</em>{" "}
            <button type="button" className="link-btn" onClick={() => setEditing(true)}>Change my words</button>
          </p>
          <div className="ask-where"><LocationBar tone="dark" /></div>
        </div>
        {results}
        {!danger && <p className="form-note" style={{ margin: 0 }}>
          Want more say in it? <button type="button" className="link-btn" onClick={() => setEditing(true)}>Answer a few questions</button> and I&apos;ll fine-tune your matches.
        </p>}
      </div>
    );
  }

  return (
    <div className="stack" style={{ gap: 32 }}>
      {fromHome && <Link href="/" className="back-link">← Back to home</Link>}
      {defaultIntro}
      {askForm}
      {results}
    </div>
  );
}

function PartnerCard({ m, rate, said, when, keyword }: { m: PartnerMatch; rate: number; said: string; when: string; keyword: string }) {
  const lines = useCart();
  const item = itemById(m.experienceId);
  const booked = lines.some((l) => l.id === m.experienceId);
  const p = m.partner;
  return (
    <article className="card card-pad match-card has-pic" style={{ color: "var(--ink)" }} aria-label={p.name}>
      <Pic hints={item ? [item.name, keyword, ...item.groups] : [keyword, p.name]} sizes="(max-width: 640px) 100vw, 220px" />
      <div className="match-main">
      <div className="row between" style={{ gap: 8 }}>
        <p className="match-rate" style={{ margin: 0 }}>{rate}% match rate</p>
        <span className="row" style={{ gap: 6 }}>
          <span className="badge badge-verified">Sheetah Verified</span>
          <span className="badge badge-sample">Sample</span>
        </span>
      </div>
      <p className="ct" style={{ fontSize: 25 }}>{p.name}</p>
      <p className="small" style={{ margin: 0 }}>
        {item ? item.name : keyword} · {m.mode === "online" ? <>Online, from {p.city}, MI</> : m.mode === "trip" ? <>A trip to {p.city}, MI</> : <>In person in {p.city}, MI</>}
        {item ? <> · {when === "Any time" ? item.detail.replace(/ · [\d.]+ mi$/, "").replace(/^Online · /, "") : `${when.toLowerCase()} if they have room`}</> : null}
      </p>
      <CrystalRating value={p.rating} count={p.ratingCount} />
      <p className="why-quote" style={{ marginTop: 8 }}>“You said {said}. {p.why}”</p>
      <div className="row" style={{ marginTop: 12, gap: 8 }}>
        {item && (
          <button
            type="button"
            className="btn btn-p btn-sm"
            disabled={booked}
            onClick={() => addToCart([item.id])}
            aria-label={booked ? `${item.name} is in your cart` : `Book ${item.name}, ${money(item.price)}`}
          >
            {booked ? "In your cart" : `Book · ${money(item.price)}`}
          </button>
        )}
        <Link href="/saved" className="btn btn-s btn-sm">Save</Link>
      </div>
      </div>
    </article>
  );
}

function ProductCard({ item, rate, said, first }: { item: CatalogItem; rate: number; said: string; first: boolean }) {
  const lines = useCart();
  const inCart = lines.some((l) => l.id === item.id);
  return (
    <article className="card card-pad match-card has-pic" style={{ color: "var(--ink)" }} aria-label={item.name}>
      <Pic hints={[item.name, item.detail, ...item.groups]} sizes="(max-width: 640px) 100vw, 220px" />
      <div className="match-main">
      <div className="row between" style={{ gap: 8 }}>
        <p className="match-rate" style={{ margin: 0 }}>{rate}% match rate</p>
        <span className="row" style={{ gap: 6 }}>
          <span className="badge badge-verified">Sheetah Verified shop</span>
          <span className="badge badge-sample">Sample</span>
        </span>
      </div>
      <p className="ct" style={{ fontSize: 25 }}>{item.name}</p>
      <p className="small" style={{ margin: 0 }}>{item.detail} · From {item.seller} · Ships anywhere in the U.S.</p>
      <CrystalRating value={item.rating} count={item.ratingCount} />
      <p className="why-quote" style={{ marginTop: 8 }}>“You said {said}. {first ? "This is the one I'd start with." : "Another good fit, if that one isn't quite you."}”</p>
      <div className="row" style={{ marginTop: 12, gap: 8 }}>
        <button
          type="button"
          className="btn btn-p btn-sm"
          disabled={inCart}
          onClick={() => addToCart([item.id])}
          aria-label={inCart ? `${item.name} is in your cart` : `Add ${item.name} to cart, ${money(item.price)}`}
        >
          {inCart ? "In your cart" : `Add to cart · ${money(item.price)}`}
        </button>
        <Link href="/saved" className="btn btn-s btn-sm">Save</Link>
      </div>
      </div>
    </article>
  );
}

function WebPicks({ keywordSlug, keywordLabel, where, ready, closer }: { keywordSlug: string; keywordLabel: string; where: string; ready: boolean; closer?: boolean }) {
  const [res, setRes] = useState<SearchResponse | null>(null);
  useEffect(() => {
    if (!where) return;
    let alive = true;
    setRes(null);
    fetch(`/api/web-picks?k=${encodeURIComponent(keywordSlug)}&where=${encodeURIComponent(where)}`)
      .then((r) => (r.ok ? r.json() : null))
      .then((j) => alive && setRes(j))
      .catch(() => alive && setRes({ mode: "sample", results: [] }));
    return () => {
      alive = false;
    };
  }, [keywordSlug, where]);

  const thumbs = res ? thumbsFor(res.results, keywordSlug) : [];

  if (!where) {
    return ready ? (
      <p className="small" style={{ margin: 0 }}>Add a city or ZIP above and I&apos;ll add a few picks from the web near you.</p>
    ) : null;
  }
  return (
    <section aria-labelledby="web-h" className="card card-pad web-picks" style={{ color: "var(--ink)" }}>
      <div className="row between">
        <h3 id="web-h" className="ct" style={{ margin: 0 }}>{closer ? "Closer to home, found on the web" : "Found on the web"}</h3>
        {res?.mode === "sample" && <span className="badge badge-sample">Sample</span>}
      </div>
      <p className="small" style={{ margin: "6px 0 0" }}>
        {keywordLabel} near {where}. I haven&apos;t checked these myself, so there&apos;s no booking or crystal rating here. Go by their own site.
      </p>
      {!res ? (
        <p className="small" style={{ margin: "12px 0 0" }}>Looking…</p>
      ) : res.results.length === 0 ? (
        <p className="small" style={{ margin: "12px 0 0" }}>Nothing good turned up nearby. I&apos;d rather tell you that than guess.</p>
      ) : (
        <ul className="ls" style={{ marginTop: 12 }}>
          {res.results.map((r, i) => (
            <li key={r.id} className="web-pick with-thumb">
              <WebThumb t={thumbs[i]} />
              <div style={{ minWidth: 0 }}>
                <p className="eb" style={{ fontSize: 9.5, margin: 0 }}>{r.site ?? r.kind} · {r.place}</p>
                <strong>{r.name}</strong>
                <p className="small" style={{ margin: "2px 0 0" }}>{r.blurb}</p>
                {r.website && (
                  <a className="visit" href={tagged(r.website)} target="_blank" rel="noopener nofollow">Visit their site</a>
                )}
              </div>
            </li>
          ))}
        </ul>
      )}
      {res?.provider === "brave" && res.results.length > 0 && (
        <p className="small" style={{ margin: "12px 0 0", opacity: 0.8 }}>Found with Brave Search.</p>
      )}
    </section>
  );
}
