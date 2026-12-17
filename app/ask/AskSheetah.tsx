"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { bundleFor, itemById, money } from "@/lib/sample/catalog";
import { BundleCard } from "@/components/BundleCard";
import { CrystalRating } from "@/components/CrystalRating";
import { LocationBar } from "@/components/LocationBar";
import { Waitlist } from "@/components/Waitlist";
import { addToCart, useCart } from "@/lib/cart";
import { usePlace } from "@/lib/usePlace";
import { inMichigan } from "@/lib/place";
import { keywordFor, planMatch, type PartnerMatch } from "@/lib/match";
import type { SearchResponse } from "@/lib/search/types";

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
  const { place, ready } = usePlace();

  // Dec 17: the home page's ask box sends ?say=…; start the match with it
  useEffect(() => {
    const say = new URLSearchParams(window.location.search).get("say");
    if (say) {
      setText(say.slice(0, 200));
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
  const bundle = {
    experience: first ? itemById(first.experienceId) : undefined,
    products: bundleFor(keyword.group).products,
  };

  return (
    <div className="stack" style={{ gap: 32 }}>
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

      {asked && thinking && (
        <p className="thinking" role="status">
          Reading what you said… <span style={{ opacity: .7 }}>checking what&apos;s near you.</span>
        </p>
      )}

      {asked && !thinking && (
        <div className="stack" role="status" style={{ gap: 20 }}>
          <p style={{ margin: 0, fontStyle: "italic" }}>
            That&apos;s plenty. I can work with that.{" "}
            {mi
              ? "You're in Michigan, so these are partners I've checked, and you can book them here."
              : place
                ? `I'm not in ${place.label} yet, so here's who can help you online, plus a few I found on the web.`
                : "Tell me where you are and I'll look nearby too. Meanwhile, here's who can help you online."}
          </p>

          {plan.partners.map((m, i) => (
            <PartnerCard key={m.partner.id} m={m} rate={[92, 86][i] ?? 80} said={said} when={when} keyword={keyword.label} />
          ))}

          {plan.partners.length === 0 && (
            <div className="card card-pad" style={{ color: "var(--ink)" }}>
              <p className="small" style={{ margin: 0 }}>
                None of my Michigan partners does {keyword.label.toLowerCase()} online yet. I&apos;d rather send you nothing than
                send you something wrong, so the picks below are from the web.
              </p>
            </div>
          )}

          {(bundle.experience || bundle.products.length > 0) && (
            <BundleCard
              bundle={bundle}
              title="Pair it with"
              intro={
                bundle.experience
                  ? "Book the session and take a few things home. Add one, or add all as a bundle."
                  : "A few things to take home. They ship anywhere in the U.S."
              }
              bundleName="Sample match bundle"
            />
          )}

          {plan.wantWeb && <WebPicks keywordSlug={keyword.slug} keywordLabel={keyword.label} where={place?.label ?? ""} ready={ready} />}

          {localEvents.length > 0 && (
            <aside aria-labelledby="ask-events-h" className="card card-pad" style={{ color: "var(--ink)" }}>
              <div className="row between">
                <h3 id="ask-events-h" className="ct" style={{ margin: 0 }}>Coming up in Michigan</h3>
                {localEvents.some((e) => e.sample) && <span className="badge badge-sample">Sample</span>}
              </div>
              <ul className="ls" style={{ marginTop: 12 }}>
                {localEvents.map((e) => (
                  <li key={e.id}>
                    <Link href={`/events/${e.id}`}>
                      {e.title}
                      <span className="small">{e.when} · {e.where}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </aside>
          )}

          {plan.waitlist && <Waitlist where={place?.label ?? ""} />}
        </div>
      )}
    </div>
  );
}

function PartnerCard({ m, rate, said, when, keyword }: { m: PartnerMatch; rate: number; said: string; when: string; keyword: string }) {
  const lines = useCart();
  const item = itemById(m.experienceId);
  const booked = lines.some((l) => l.id === m.experienceId);
  const p = m.partner;
  return (
    <article className="card card-pad stack match-card" style={{ color: "var(--ink)", gap: 6 }} aria-label={p.name}>
      <div className="row between" style={{ gap: 8 }}>
        <p className="match-rate" style={{ margin: 0 }}>{rate}% match rate</p>
        <span className="row" style={{ gap: 6 }}>
          <span className="badge badge-verified">Sheetah Verified</span>
          <span className="badge badge-sample">Sample</span>
        </span>
      </div>
      <p className="ct" style={{ fontSize: 25 }}>{p.name}</p>
      <p className="small" style={{ margin: 0 }}>
        {item ? item.name : keyword} · {m.mode === "online" ? <>Online, from {p.city}, MI</> : <>In person in {p.city}, MI</>}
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
    </article>
  );
}

function WebPicks({ keywordSlug, keywordLabel, where, ready }: { keywordSlug: string; keywordLabel: string; where: string; ready: boolean }) {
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

  if (!where) {
    return ready ? (
      <p className="small" style={{ margin: 0 }}>Add a city or ZIP above and I&apos;ll add a few picks from the web near you.</p>
    ) : null;
  }
  return (
    <section aria-labelledby="web-h" className="card card-pad web-picks" style={{ color: "var(--ink)" }}>
      <div className="row between">
        <h3 id="web-h" className="ct" style={{ margin: 0 }}>Found on the web</h3>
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
          {res.results.map((r) => (
            <li key={r.id} className="web-pick">
              <p className="eb" style={{ fontSize: 9.5, margin: 0 }}>{r.kind} · {r.place}</p>
              {r.website ? (
                <a href={r.website} target="_blank" rel="noopener nofollow" style={{ fontWeight: 700 }}>{r.name}</a>
              ) : (
                <strong>{r.name}</strong>
              )}
              <p className="small" style={{ margin: "2px 0 0" }}>{r.blurb}</p>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
