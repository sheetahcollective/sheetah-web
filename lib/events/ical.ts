// Reads an iCal (.ics) calendar: the format Google Calendar, Apple Calendar,
// Outlook, Square Appointments, Wix and WordPress event plugins all publish.
// Handles all-day events, time zones, cancelled events and simple repeating
// events (daily, weekly on set days, monthly), which covers weekly classes.

import { TZ, isValidTimeZone, zonedParts, zonedToUtc } from "./core.ts";
import type { RawEvent } from "./core.ts";

type Prop = { name: string; params: Record<string, string>; value: string };

function unescapeText(v: string) {
  return v.replace(/\\n/gi, "\n").replace(/\\([,;\\])/g, "$1");
}

function parseLine(line: string): Prop | null {
  // NAME;PARAM=a;PARAM2="b:c":value
  let i = 0;
  let inQuote = false;
  for (; i < line.length; i++) {
    const c = line[i];
    if (c === '"') inQuote = !inQuote;
    else if (c === ":" && !inQuote) break;
  }
  if (i >= line.length) return null;
  const head = line.slice(0, i);
  const value = line.slice(i + 1);
  const [name, ...rest] = head.split(";");
  const params: Record<string, string> = {};
  for (const r of rest) {
    const eq = r.indexOf("=");
    if (eq > 0) params[r.slice(0, eq).toUpperCase()] = r.slice(eq + 1).replace(/^"|"$/g, "");
  }
  return { name: name.toUpperCase(), params, value };
}

type When = { date: Date; allDay: boolean; tz: string };

function parseWhen(p: Prop | undefined): When | null {
  if (!p) return null;
  const v = p.value.trim();
  const m = v.match(/^(\d{4})(\d{2})(\d{2})(?:T(\d{2})(\d{2})(\d{2})?(Z)?)?$/);
  if (!m) return null;
  const [, y, mo, d, h, mi, s, z] = m;
  if (!h || p.params.VALUE === "DATE") return { date: zonedToUtc(+y, +mo, +d, 0, 0, 0, TZ), allDay: true, tz: TZ };
  if (z) return { date: new Date(Date.UTC(+y, +mo - 1, +d, +h, +mi, +(s ?? 0))), allDay: false, tz: TZ };
  const tz = p.params.TZID && isValidTimeZone(p.params.TZID) ? p.params.TZID : TZ;
  return { date: zonedToUtc(+y, +mo, +d, +h, +mi, +(s ?? 0), tz), allDay: false, tz };
}

function parseDuration(v: string | undefined) {
  const m = v?.match(/^P(?:(\d+)W)?(?:(\d+)D)?(?:T(?:(\d+)H)?(?:(\d+)M)?(?:(\d+)S)?)?$/);
  if (!m) return null;
  const [, w, d, h, mi, s] = m.map((x) => +(x ?? 0));
  return ((w * 7 + d) * 24 * 3600 + h * 3600 + mi * 60 + s) * 1000;
}

const DAYS = ["SU", "MO", "TU", "WE", "TH", "FR", "SA"];

/** Start times of a repeating event, from its first start up to `until`. */
function expand(first: When, rrule: string, until: Date, exdates: Set<number>): Date[] {
  const r: Record<string, string> = {};
  for (const part of rrule.split(";")) {
    const [k, v] = part.split("=");
    if (k && v) r[k.toUpperCase()] = v;
  }
  const freq = r.FREQ;
  if (!["DAILY", "WEEKLY", "MONTHLY"].includes(freq)) return [first.date];
  const interval = Math.max(1, +(r.INTERVAL ?? 1));
  const count = r.COUNT ? +r.COUNT : Infinity;
  const ruleUntil = r.UNTIL ? parseWhen({ name: "UNTIL", params: {}, value: r.UNTIL })?.date : undefined;
  const stop = ruleUntil && ruleUntil < until ? ruleUntil : until;
  const p = zonedParts(first.date, first.tz);
  const byDay = (r.BYDAY ?? "")
    .split(",")
    .map((d) => DAYS.indexOf(d.replace(/^[+-]?\d+/, "")))
    .filter((d) => d >= 0);

  const out: Date[] = [];
  let made = 0;
  const at = (dayIndex: number) => {
    const d = new Date(Date.UTC(p.y, p.m - 1, p.d + dayIndex));
    return first.allDay
      ? zonedToUtc(d.getUTCFullYear(), d.getUTCMonth() + 1, d.getUTCDate(), 0, 0, 0, TZ)
      : zonedToUtc(d.getUTCFullYear(), d.getUTCMonth() + 1, d.getUTCDate(), p.h, p.mi, p.s, first.tz);
  };
  const push = (t: Date) => {
    if (t < first.date) return true;
    if (t > stop || made >= count) return false;
    made++;
    if (!exdates.has(Math.floor(+t / 60000))) out.push(t);
    return true;
  };

  for (let step = 0; step < 800; step++) {
    if (freq === "DAILY") {
      if (!push(at(step * interval))) break;
    } else if (freq === "WEEKLY") {
      const firstDow = new Date(Date.UTC(p.y, p.m - 1, p.d)).getUTCDay();
      const days = byDay.length ? [...byDay].sort((a, b) => a - b) : [firstDow];
      let keep = true;
      for (const dow of days) {
        if (!push(at(step * interval * 7 + (dow - firstDow)))) {
          keep = false;
          break;
        }
      }
      if (!keep) break;
    } else {
      const d = new Date(Date.UTC(p.y, p.m - 1 + step * interval, 1));
      const last = new Date(Date.UTC(d.getUTCFullYear(), d.getUTCMonth() + 1, 0)).getUTCDate();
      if (p.d > last) continue; // no 31st this month
      const t = first.allDay
        ? zonedToUtc(d.getUTCFullYear(), d.getUTCMonth() + 1, p.d, 0, 0, 0, TZ)
        : zonedToUtc(d.getUTCFullYear(), d.getUTCMonth() + 1, p.d, p.h, p.mi, p.s, first.tz);
      if (!push(t)) break;
    }
  }
  return out;
}

const minuteKey = (d: Date) => Math.floor(+d / 60000);

/** All events in a calendar that start before `until`, repeats included. */
export function parseIcal(text: string, until: Date): RawEvent[] {
  const lines = text.replace(/\r?\n[ \t]/g, "").split(/\r?\n/);
  const blocks: Prop[][] = [];
  let cur: Prop[] | null = null;
  let depth = 0;
  for (const line of lines) {
    if (/^BEGIN:VEVENT$/i.test(line)) {
      cur = [];
      depth = 0;
      continue;
    }
    if (!cur) continue;
    if (/^BEGIN:/i.test(line)) depth++;
    else if (/^END:VEVENT$/i.test(line)) {
      blocks.push(cur);
      cur = null;
    } else if (/^END:/i.test(line)) depth--;
    else if (depth === 0) {
      const p = parseLine(line);
      if (p) cur.push(p);
    }
  }

  const get = (b: Prop[], n: string) => b.find((p) => p.name === n);
  const all = (b: Prop[], n: string) => b.filter((p) => p.name === n);

  // Changed single dates of a repeating event (RECURRENCE-ID) replace that date.
  const overridden = new Map<string, Set<number>>();
  for (const b of blocks) {
    const rid = parseWhen(get(b, "RECURRENCE-ID"));
    const uid = get(b, "UID")?.value;
    if (rid && uid) {
      if (!overridden.has(uid)) overridden.set(uid, new Set());
      overridden.get(uid)!.add(minuteKey(rid.date));
    }
  }

  const out: RawEvent[] = [];
  for (const b of blocks) {
    const start = parseWhen(get(b, "DTSTART"));
    if (!start) continue;
    const uid = get(b, "UID")?.value || `${get(b, "SUMMARY")?.value}-${+start.date}`;
    const endWhen = parseWhen(get(b, "DTEND"));
    const dur = endWhen ? +endWhen.date - +start.date : parseDuration(get(b, "DURATION")?.value) ?? (start.allDay ? 86_400_000 : 0);
    const status = get(b, "STATUS")?.value.toUpperCase();
    const base = {
      title: unescapeText(get(b, "SUMMARY")?.value ?? ""),
      description: unescapeText(get(b, "DESCRIPTION")?.value ?? ""),
      location: unescapeText(get(b, "LOCATION")?.value ?? ""),
      url: get(b, "URL")?.value.trim() || undefined,
      allDay: start.allDay,
      cancelled: status === "CANCELLED",
    };
    const rid = parseWhen(get(b, "RECURRENCE-ID"));
    const rrule = get(b, "RRULE")?.value;
    if (rrule && !rid) {
      const ex = new Set<number>(overridden.get(uid) ?? []);
      for (const p of all(b, "EXDATE")) {
        for (const v of p.value.split(",")) {
          const w = parseWhen({ ...p, value: v });
          if (w) ex.add(minuteKey(w.date));
        }
      }
      for (const t of expand(start, rrule, until, ex)) {
        out.push({ ...base, uid: `${uid}#${minuteKey(t)}`, start: t, end: new Date(+t + dur) });
      }
    } else {
      if (start.date > until) continue;
      const key = rid ? `${uid}#${minuteKey(rid.date)}` : uid;
      out.push({ ...base, uid: key, start: start.date, end: new Date(+start.date + dur) });
    }
  }
  return out;
}
