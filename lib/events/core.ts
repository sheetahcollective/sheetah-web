// Michigan events: the rules every event follows, shared by the website and by
// the daily job (scripts/events/update-events.ts). Plain TypeScript with no
// framework imports, so Node can run it directly.
//
// Rules worth keeping:
// - Events come only from organizers who said yes: their own calendar feed,
//   their Eventbrite organizer page, or the submit form (/events/submit).
//   Never scrape a site.
// - An event moves to the archive at 11:59 PM Michigan time on its end date.
//   That is worked out from the clock (archiveAt), so it happens on time with
//   no paid plan and no database. Archived events are never deleted, unless
//   the organizer asks us to take them down.
// - Only events that match the closed woobeing keyword list get in, and
//   clinical events stay out.
// - Sheetah's own words never claim that anything heals, cures or treats.
//   The organizer's own description is shown labeled as theirs, and dropped
//   if it makes health claims.

import { KEYWORDS } from "../keywords.ts";
import type { KeywordGroup } from "../keywords.ts";

export const TZ = "America/Detroit";

export type EventSourceKind = "form" | "eventbrite" | "ical";

export type EventSource = {
  /** Short id, such as "still-point-ical". */
  id: string;
  kind: EventSourceKind;
  /** The organizer's name, as they gave it. */
  name: string;
  /** When the organizer agreed, and who agreed (kept for the record). */
  consent: { date: string; by: string; archive: boolean };
  /** iCal address (Google Calendar, Square, WordPress, Wix and so on). */
  url?: string;
  /** Eventbrite organization id, for kind "eventbrite". */
  organizationId?: string;
  /** The organizer's own website, shown as the organizer link. */
  website?: string;
  /** Their Michigan directory listing, if they have one. */
  listingId?: string;
  /** Their home city, used when an event gives no place. */
  city?: string;
  /** Paid featured spot (labeled "Featured partner"). */
  featured?: boolean;
  /** Paid sponsored spot (labeled "Sponsored"). */
  sponsored?: boolean;
  /** Sheetah earns a share of ticket sales, as agreed with this partner. */
  ticketShare?: boolean;
  /** Keyword to use when an event's own words match none (only for partners whose whole business is one practice). */
  defaultKeyword?: string;
  /** Set false to stop checking this source without losing its past events. */
  enabled?: boolean;
};

export type SheetahEvent = {
  id: string;
  title: string;
  /** ISO times with offset. */
  start: string;
  end: string;
  allDay?: boolean;
  online?: boolean;
  venue?: { name?: string; street?: string; city: string };
  organizer: { name: string; url?: string; listingId?: string };
  /** The organizer's own page for this event. Always shown. */
  url: string;
  source: { id: string; kind: EventSourceKind; name: string };
  /** The organizer's own words, trimmed. Shown labeled as theirs. */
  summary?: string;
  keyword: string;
  group: KeywordGroup;
  price?: { min: number; max?: number; free?: boolean };
  featured?: boolean;
  sponsored?: boolean;
  ticketShare?: boolean;
  cancelled?: boolean;
  /** Other places the same event was found. */
  alsoOn?: string[];
  firstSeen: string;
  lastSeen: string;
  /** Made-up event for the preview. Dropped once real events load. */
  sample?: boolean;
};

// ---------- Time, always in Michigan time ----------

type Parts = { y: number; m: number; d: number; h: number; mi: number; s: number };

const fmtCache = new Map<string, Intl.DateTimeFormat>();
function formatter(tz: string) {
  let f = fmtCache.get(tz);
  if (!f) {
    f = new Intl.DateTimeFormat("en-US", {
      timeZone: tz,
      hourCycle: "h23",
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
    });
    fmtCache.set(tz, f);
  }
  return f;
}

/** Wall-clock parts of an instant in a time zone. */
export function zonedParts(date: Date, tz = TZ): Parts {
  const o: Record<string, string> = {};
  for (const p of formatter(tz).formatToParts(date)) o[p.type] = p.value;
  return { y: +o.year, m: +o.month, d: +o.day, h: +o.hour % 24, mi: +o.minute, s: +o.second };
}

function offsetMs(date: Date, tz: string) {
  const p = zonedParts(date, tz);
  return Date.UTC(p.y, p.m - 1, p.d, p.h, p.mi, p.s) - Math.floor(date.getTime() / 1000) * 1000;
}

/** The instant when the clock in `tz` reads this date and time. */
export function zonedToUtc(y: number, m: number, d: number, h = 0, mi = 0, s = 0, tz = TZ): Date {
  const guess = Date.UTC(y, m - 1, d, h, mi, s);
  let t = guess - offsetMs(new Date(guess), tz);
  t = guess - offsetMs(new Date(t), tz);
  return new Date(t);
}

export function isValidTimeZone(tz: string) {
  try {
    formatter(tz);
    return true;
  } catch {
    return false;
  }
}

const pad = (n: number) => String(n).padStart(2, "0");

/** The Michigan calendar date (YYYY-MM-DD) of an instant. */
export function michiganDate(iso: string | Date) {
  const p = zonedParts(new Date(iso));
  return `${p.y}-${pad(p.m)}-${pad(p.d)}`;
}

/** ISO string with the Michigan offset, such as 2027-01-10T19:00:00-05:00. */
export function toMichiganIso(date: Date) {
  const p = zonedParts(date);
  const off = Math.round(offsetMs(date, TZ) / 60000);
  const sign = off < 0 ? "-" : "+";
  const a = Math.abs(off);
  return `${p.y}-${pad(p.m)}-${pad(p.d)}T${pad(p.h)}:${pad(p.mi)}:${pad(p.s)}${sign}${pad(Math.floor(a / 60))}:${pad(a % 60)}`;
}

/**
 * When the event moves to the archive: 11:59 PM Michigan time on its end
 * date. An event that ends at exactly midnight counts as ending the day
 * before (that is how all-day and late-night events are stored).
 */
export function archiveAt(e: Pick<SheetahEvent, "start" | "end">): Date {
  const start = new Date(e.start);
  const end = new Date(e.end || e.start);
  let p = zonedParts(end);
  if (end > start && p.h === 0 && p.mi === 0 && p.s === 0) {
    const prev = new Date(Date.UTC(p.y, p.m - 1, p.d) - 86_400_000);
    p = { ...p, y: prev.getUTCFullYear(), m: prev.getUTCMonth() + 1, d: prev.getUTCDate() };
  }
  return zonedToUtc(p.y, p.m, p.d, 23, 59, 0);
}

export function isArchived(e: Pick<SheetahEvent, "start" | "end">, now: Date | number = Date.now()) {
  return +new Date(now) >= +archiveAt(e);
}

const dayFmt = new Intl.DateTimeFormat("en-US", { timeZone: TZ, weekday: "short", month: "short", day: "numeric" });
const dayYearFmt = new Intl.DateTimeFormat("en-US", { timeZone: TZ, weekday: "short", month: "short", day: "numeric", year: "numeric" });
const timeFmt = new Intl.DateTimeFormat("en-US", { timeZone: TZ, hour: "numeric", minute: "2-digit" });

/** "Sat, Jan 9 · 7:00 PM to 8:30 PM", in Michigan time. */
export function formatWhen(e: Pick<SheetahEvent, "start" | "end" | "allDay">, withYear = false) {
  const start = new Date(e.start);
  const end = new Date(e.end || e.start);
  const day = (d: Date) => (withYear ? dayYearFmt : dayFmt).format(d);
  const lastDay = new Date(+archiveAt(e) - 60_000);
  const sameDay = michiganDate(start) === michiganDate(lastDay);
  if (e.allDay) return sameDay ? `${day(start)} · all day` : `${day(start)} to ${day(lastDay)}`;
  if (sameDay) return `${day(start)} · ${timeFmt.format(start)}${+end > +start ? ` to ${timeFmt.format(end)}` : ""}`;
  return `${day(start)}, ${timeFmt.format(start)} to ${day(end)}, ${timeFmt.format(end)}`;
}

// ---------- Category filter ----------

export const norm = (s: string) =>
  s
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/[’']/g, "")
    .replace(/[^a-z0-9]+/g, " ")
    .trim();

/** Extra words that show up in event titles, each pointing at a keyword on the closed list. */
const EVENT_WORDS: [string, string][] = [
  ["sound journey", "sound-bath"],
  ["gong", "sound-bath"],
  ["crystal bowl", "sound-bath"],
  ["sound meditation", "sound-bath"],
  ["reiki share", "reiki"],
  ["reiki circle", "reiki"],
  ["psychic fair", "psychic-reading"],
  ["psychic expo", "psychic-reading"],
  ["intuitive fair", "psychic-reading"],
  ["oracle", "tarot-reading"],
  ["astrology workshop", "astrology-reading"],
  ["natal chart", "astrology-reading"],
  ["meditation circle", "meditation"],
  ["mindfulness", "meditation"],
  ["yin yoga", "yoga"],
  ["yoga nidra", "yoga"],
  ["new moon", "moon-circle"],
  ["full moon", "moon-circle"],
  ["moon ceremony", "moon-circle"],
  ["solstice", "moon-circle"],
  ["equinox", "moon-circle"],
  ["goddess circle", "womens-circle"],
  ["red tent", "womens-circle"],
  ["metaphysical fair", "metaphysical-shop"],
  ["holistic fair", "metaphysical-shop"],
  ["crystal show", "crystal-shop"],
  ["gem and mineral show", "crystal-shop"],
  ["herb walk", "herbalist"],
  ["plant medicine walk", "herbalist"],
  ["tea ceremony", "cacao-ceremony"],
];

/** Events with these words stay out: clinical care is held back from Sheetah. */
const CLINICAL = [
  "psychotherapy",
  "psychiatr",
  "counseling",
  "counselling",
  "behavioral health",
  "behavioural health",
  "mental health clinic",
  "licensed therapist",
  "lcsw",
  "lpc",
  "ceu",
  "continuing education",
  "medical",
  "physician",
  "clinic",
  "rehab",
  "addiction treatment",
  "detox",
  "diagnos",
  "prescri",
  "ketamine",
  "psilocybin",
  "ayahuasca",
];

/** Health claims we never pass on. An organizer description with these is dropped (the event stays). */
const CLAIMS = /\b(cures?|cured|curing|heals? (your |the )?(cancer|disease|illness|depression|anxiety|trauma)|treats? (cancer|disease|depression|anxiety|ptsd)|reverses?|guaranteed (results|healing))\b/i;

function hasWord(hay: string, needle: string) {
  return ` ${hay} `.includes(` ${needle} `);
}

/** True when text (already normalized with `norm`) reads as clinical care, which Sheetah keeps out. */
export function isClinical(hay: string) {
  return CLINICAL.some((w) => (w.length <= 4 ? hasWord(hay, w) : hay.includes(w)));
}

/**
 * The keyword an event belongs to, or null when it isn't woobeing or is
 * clinical. Looks at the title first, then the description.
 */
export function classify(title: string, description = "", fallback?: string): { keyword: string; group: KeywordGroup } | null {
  const t = norm(title);
  const all = norm(`${title} ${description.slice(0, 600)}`);
  if (isClinical(all)) return null;
  const phrases: [string, string][] = [];
  for (const k of KEYWORDS) {
    // Things to buy and places to stay aren't events, so everyday words like
    // "tea" or "cabin" never pull an event in or change its group.
    if (k.group === "Products" || k.group === "Lodging") continue;
    phrases.push([norm(k.label), k.slug]);
    for (const a of k.aliases ?? []) phrases.push([norm(a), k.slug]);
  }
  for (const [w, slug] of EVENT_WORDS) phrases.push([norm(w), slug]);
  phrases.sort((a, b) => b[0].length - a[0].length);
  const find = (hay: string) => phrases.find(([p]) => p && hasWord(hay, p))?.[1];
  const slug = find(t) ?? find(norm(description.slice(0, 600))) ?? fallback;
  const k = slug ? KEYWORDS.find((x) => x.slug === slug) : undefined;
  return k ? { keyword: k.slug, group: k.group } : null;
}

/** The organizer's description, trimmed to a few sentences, or nothing if it makes health claims. */
export function cleanSummary(text: string | undefined, max = 280) {
  if (!text) return undefined;
  const plain = text
    .replace(/<[^>]+>/g, " ")
    .replace(/&nbsp;/g, " ")
    .replace(/&amp;/g, "&")
    .replace(/&#39;|&rsquo;/g, "’")
    .replace(/&quot;/g, '"')
    .replace(/https?:\/\/\S+/g, "")
    .replace(/\s+/g, " ")
    .trim();
  if (!plain || CLAIMS.test(plain)) return undefined;
  if (plain.length <= max) return plain;
  const cut = plain.slice(0, max);
  const stop = Math.max(cut.lastIndexOf(". "), cut.lastIndexOf("! "), cut.lastIndexOf("? "));
  return stop > 80 ? cut.slice(0, stop + 1) : `${cut.slice(0, cut.lastIndexOf(" "))}…`;
}

// ---------- Michigan check ----------

const OTHER_STATES =
  /,\s*(AL|AK|AZ|AR|CA|CO|CT|DE|FL|GA|HI|ID|IL|IN|IA|KS|KY|LA|ME|MD|MA|MN|MS|MO|MT|NE|NV|NH|NJ|NM|NY|NC|ND|OH|OK|OR|PA|RI|SC|SD|TN|TX|UT|VT|VA|WA|WV|WI|WY|ON)\b\s*\d{0,5}/;

export function looksOnline(location: string) {
  return /\b(online|virtual|zoom|livestream|live stream|google meet)\b/i.test(location);
}

/** City and venue from a free-text place, such as "Still Point Studio, 123 Main St, Ferndale, MI 48220". */
export function parsePlace(location: string): { inMichigan: boolean | null; city?: string; name?: string; street?: string } {
  const loc = location.trim();
  if (!loc) return { inMichigan: null };
  const parts = loc.split(",").map((s) => s.trim()).filter(Boolean);
  const miAt = parts.findIndex((p) => /^(MI|Michigan)\b/i.test(p));
  const inMichigan = miAt > 0 || /\b4[89]\d{3}\b/.test(loc) ? true : OTHER_STATES.test(loc) ? false : null;
  const city = miAt > 0 ? parts[miAt - 1] : undefined;
  const first = parts[0];
  const name = first && !/^\d/.test(first) && first !== city ? first : undefined;
  const street = parts.find((p) => /^\d+\s+\S+/.test(p));
  return { inMichigan, city, name, street };
}

// ---------- Ids, duplicates and merging ----------

/** Short, stable hash (FNV-1a). */
export function hash(s: string) {
  let h = 0x811c9dc5;
  for (let i = 0; i < s.length; i++) {
    h ^= s.charCodeAt(i);
    h = Math.imul(h, 0x01000193);
  }
  return (h >>> 0).toString(36);
}

export const slugify = (s: string) => norm(s).replace(/ /g, "-").slice(0, 60).replace(/-+$/, "");

export function eventId(title: string, start: string, sourceId: string, uid: string) {
  return `${slugify(title)}-${michiganDate(start)}-${hash(`${sourceId}|${uid}`).slice(0, 5)}`;
}

/** Same title, same Michigan day, same city (or online) means the same event, wherever it was found. */
export function dedupeKey(e: Pick<SheetahEvent, "title" | "start" | "venue" | "online">) {
  const where = e.online ? "online" : norm(e.venue?.city ?? "");
  const title = norm(e.title).replace(/\b(the|a|an|with|at|and)\b/g, "").replace(/\s+/g, " ").trim();
  return `${title}|${michiganDate(e.start)}|${where}`;
}

/** Which source wins when the same event comes from two places. */
const RANK: Record<EventSourceKind, number> = { form: 3, eventbrite: 2, ical: 1 };

const CONTENT_FIELDS = ["title", "start", "end", "allDay", "online", "venue", "organizer", "url", "summary", "keyword", "group", "price", "featured", "sponsored", "ticketShare", "cancelled"] as const;

/**
 * Adds new events and updates changed ones. Nothing is ever removed:
 * an event that disappears from its source stays as it was, and an event
 * already in the archive is never changed.
 */
export function mergeEvents(existing: SheetahEvent[], incoming: SheetahEvent[], now: Date) {
  const nowIso = now.toISOString();
  const list = existing.map((e) => ({ ...e }));
  const byId = new Map(list.map((e) => [e.id, e]));
  const byKey = new Map(list.map((e) => [dedupeKey(e), e]));
  let added = 0;
  let updated = 0;
  let duplicates = 0;

  for (const inc of incoming) {
    const cur = byId.get(inc.id) ?? byKey.get(dedupeKey(inc));
    if (!cur) {
      const e = { ...inc, firstSeen: nowIso, lastSeen: nowIso };
      list.push(e);
      byId.set(e.id, e);
      byKey.set(dedupeKey(e), e);
      added++;
      continue;
    }
    if (isArchived(cur, now)) continue;
    const sameSource = cur.source.id === inc.source.id;
    if (!sameSource) duplicates++;
    if (!sameSource && RANK[inc.source.kind] < RANK[cur.source.kind]) {
      if (!cur.alsoOn?.includes(inc.source.name)) cur.alsoOn = [...(cur.alsoOn ?? []), inc.source.name];
      cur.lastSeen = nowIso;
      continue;
    }
    const before = JSON.stringify(CONTENT_FIELDS.map((f) => cur[f]));
    const oldKey = dedupeKey(cur);
    for (const f of CONTENT_FIELDS) (cur as Record<string, unknown>)[f] = inc[f];
    if (!sameSource) {
      if (!cur.alsoOn?.includes(cur.source.name)) cur.alsoOn = [...(cur.alsoOn ?? []), cur.source.name];
      cur.source = inc.source;
    }
    cur.lastSeen = nowIso;
    byKey.delete(oldKey);
    byKey.set(dedupeKey(cur), cur);
    if (JSON.stringify(CONTENT_FIELDS.map((f) => cur[f])) !== before) updated++;
  }

  list.sort((a, b) => +new Date(a.start) - +new Date(b.start) || a.id.localeCompare(b.id));
  return { events: list, added, updated, duplicates };
}

/** Turns a raw event from any source into a Sheetah event, or explains why it was left out. */
export type RawEvent = {
  uid: string;
  title: string;
  start: Date;
  end: Date;
  allDay?: boolean;
  description?: string;
  location?: string;
  url?: string;
  online?: boolean;
  venue?: { name?: string; street?: string; city?: string; region?: string };
  price?: { min: number; max?: number; free?: boolean };
  cancelled?: boolean;
  organizerName?: string;
};

export type Skip = "not woobeing or clinical" | "not in Michigan" | "already over" | "too far ahead" | "no link" | "no title";

export const HORIZON_DAYS = 180;

export function toSheetahEvent(raw: RawEvent, source: EventSource, now: Date): SheetahEvent | Skip {
  const title = raw.title?.replace(/\s+/g, " ").trim();
  if (!title) return "no title";
  const cat = classify(title, raw.description ?? "", source.defaultKeyword);
  if (!cat) return "not woobeing or clinical";

  const place = parsePlace(raw.location ?? "");
  const online = raw.online ?? looksOnline(raw.location ?? "");
  const region = raw.venue?.region;
  let inMichigan: boolean | null = region ? /^(MI|Michigan)$/i.test(region) : place.inMichigan;
  if (inMichigan === null) inMichigan = Boolean(source.city || source.listingId); // a Michigan partner's own calendar
  if (!inMichigan) return "not in Michigan";

  const start = toMichiganIso(raw.start);
  const end = toMichiganIso(raw.end > raw.start ? raw.end : raw.start);
  if (isArchived({ start, end }, now)) return "already over";
  if (+raw.start - +now > HORIZON_DAYS * 86_400_000) return "too far ahead";

  const url = raw.url || source.website;
  if (!url || !/^https:\/\//.test(url)) return "no link";

  const city = raw.venue?.city || place.city || source.city;
  return {
    id: eventId(title, start, source.id, raw.uid),
    title,
    start,
    end,
    allDay: raw.allDay || undefined,
    online: online || undefined,
    venue: !online && city ? { name: raw.venue?.name || place.name, street: raw.venue?.street || place.street, city } : undefined,
    organizer: { name: raw.organizerName || source.name, url: source.website, listingId: source.listingId },
    url,
    source: { id: source.id, kind: source.kind, name: source.kind === "eventbrite" ? "Eventbrite" : source.kind === "form" ? "Sent in by the organizer" : `${source.name} calendar` },
    summary: cleanSummary(raw.description),
    keyword: cat.keyword,
    group: cat.group,
    price: raw.price,
    featured: source.featured || undefined,
    sponsored: source.sponsored || undefined,
    ticketShare: source.ticketShare || undefined,
    cancelled: raw.cancelled || undefined,
    firstSeen: now.toISOString(),
    lastSeen: now.toISOString(),
  };
}
