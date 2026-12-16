// The daily Michigan events job. GitHub Actions runs it every night just
// after midnight Michigan time (.github/workflows/daily-events.yml), then
// saves data/events.json, which rebuilds the site on Vercel.
//
//   npm run update-events                      check every source and save
//   npm run update-events -- --dry-run         check, show what would change, save nothing
//   npm run update-events -- --ics=file.ics --as=source-id
//                                              read a local calendar file instead of the web (for testing)
//   --sources=… --events=… --now=2027-01-05T12:00:00Z
//                                              other files or another "now" (for testing)
//
// What it does, in order:
// 1. Reads the organizers who said yes (data/event-sources.json).
// 2. Gets each one's upcoming events: their iCal calendar or their Eventbrite page.
// 3. Keeps only woobeing events in Michigan (closed keyword list, clinical left out).
// 4. Skips duplicates: same event from two places is kept once.
// 5. Adds new events, updates changed ones, never deletes anything.
// The archive needs no step here: an event moves to the archive by itself at
// 11:59 PM Michigan time on its end date (lib/events/core.ts, archiveAt).

import fs from "node:fs";
import path from "node:path";
import { HORIZON_DAYS, mergeEvents, toSheetahEvent } from "../../lib/events/core.ts";
import type { EventSource, RawEvent, SheetahEvent, Skip } from "../../lib/events/core.ts";
import { parseIcal } from "../../lib/events/ical.ts";
import { fetchEventbrite } from "../../lib/events/eventbrite.ts";

const ROOT = path.resolve(import.meta.dirname, "../..");
const USER_AGENT = "SheetahEvents/1.0 (+https://sheetahcollective.com/events/submit)";
const args = Object.fromEntries(
  process.argv.slice(2).map((a) => {
    const [k, v] = a.replace(/^--/, "").split("=");
    return [k, v ?? "true"];
  }),
);
const dryRun = args["dry-run"] === "true";
const SOURCES = path.resolve(ROOT, args.sources ?? "data/event-sources.json");
const EVENTS = path.resolve(ROOT, args.events ?? "data/events.json");
const now = args.now ? new Date(args.now) : new Date();
const until = new Date(+now + HORIZON_DAYS * 86_400_000);

type Store = { updated: string; events: SheetahEvent[] };
const readJson = <T,>(file: string, fallback: T): T => (fs.existsSync(file) ? (JSON.parse(fs.readFileSync(file, "utf8")) as T) : fallback);

const sources = readJson<{ sources: EventSource[] }>(SOURCES, { sources: [] }).sources;
const store = readJson<Store>(EVENTS, { updated: "", events: [] });

async function getRaw(source: EventSource): Promise<RawEvent[]> {
  if (args.ics && args.as === source.id) return parseIcal(fs.readFileSync(path.resolve(args.ics), "utf8"), until);
  if (source.kind === "ical") {
    if (!source.url || !/^https:\/\//.test(source.url.replace(/^webcal:/, "https:"))) throw new Error("needs an https calendar address");
    const res = await fetch(source.url.replace(/^webcal:/, "https:"), { headers: { "User-Agent": USER_AGENT }, signal: AbortSignal.timeout(20_000) });
    if (!res.ok) throw new Error(`calendar answered ${res.status}`);
    const text = await res.text();
    if (!/BEGIN:VCALENDAR/i.test(text)) throw new Error("that address isn't an iCal calendar");
    return parseIcal(text, until);
  }
  if (source.kind === "eventbrite") {
    const token = process.env.EVENTBRITE_TOKEN;
    if (!token) throw new Error("EVENTBRITE_TOKEN isn't set yet");
    return fetchEventbrite(source, token);
  }
  return []; // "form" events arrive from the submit form once it's connected
}

const incoming: SheetahEvent[] = [];
const report: string[] = [];
for (const source of sources) {
  if (source.enabled === false) continue;
  if (!source.consent?.date) {
    report.push(`- ${source.name}: skipped, no consent on record`);
    continue;
  }
  try {
    const raw = await getRaw(source);
    const skipped: Partial<Record<Skip, number>> = {};
    let kept = 0;
    for (const r of raw) {
      const e = toSheetahEvent(r, source, now);
      if (typeof e === "string") skipped[e] = (skipped[e] ?? 0) + 1;
      else {
        incoming.push(e);
        kept++;
      }
    }
    const why = Object.entries(skipped).map(([k, n]) => `${n} ${k}`).join(", ");
    report.push(`- ${source.name}: ${raw.length} found, ${kept} kept${why ? ` (left out: ${why})` : ""}`);
  } catch (err) {
    report.push(`- ${source.name}: couldn't check today (${(err as Error).message}). Its events stay as they were.`);
  }
}

// Made-up preview events go once real ones arrive.
const base = incoming.length ? store.events.filter((e) => !e.sample) : store.events;
const dropped = store.events.length - base.length;
const { events, added, updated, duplicates } = mergeEvents(base, incoming, now);

console.log(`Michigan events, ${now.toISOString()}`);
console.log(report.length ? report.join("\n") : "- No organizer sources yet. Add them in data/event-sources.json.");
console.log(`${added} new, ${updated} changed, ${duplicates} duplicates skipped, ${events.length} kept in total (upcoming and archive).`);
if (dropped) console.log(`${dropped} sample events removed now that real events are in.`);

if (dryRun) {
  console.log("Dry run: nothing saved.");
} else {
  fs.writeFileSync(EVENTS, `${JSON.stringify({ updated: now.toISOString(), events }, null, 2)}\n`);
}
