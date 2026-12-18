// Saving the site's forms to Supabase (Dec 18, 2026). Only the server talks to Supabase,
// with the public (publishable) key. The tables let that key add rows and nothing else:
// no reading, changing or deleting (row-level security, see the Supabase migration
// "forms_waitlist_and_event_submissions"). Sign-ups are read in the Supabase dashboard.

export type FormKind = "waitlist" | "event" | "click";

/** Which wording of the organizer OK each submission agreed to. Change when the wording changes. */
export const EVENT_CONSENT_VERSION = "2026-12-17-draft";

const URL_ = process.env.NEXT_PUBLIC_SUPABASE_URL;
const KEY = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

export const formsConnected = () => Boolean(URL_ && KEY);

const EMAIL = /^[^@\s]+@[^@\s]+\.[^@\s]+$/;

function text(v: FormDataEntryValue | null, max: number): string | null {
  if (typeof v !== "string") return null;
  const t = v.trim();
  return t ? t.slice(0, max) : null;
}
function link(v: FormDataEntryValue | null, max = 1000): string | null {
  const t = text(v, max);
  if (!t) return null;
  try {
    const u = new URL(t);
    return u.protocol === "https:" || u.protocol === "http:" ? u.toString() : null;
  } catch {
    return null;
  }
}
const day = (v: FormDataEntryValue | null) => {
  const t = text(v, 10);
  return t && /^\d{4}-\d{2}-\d{2}$/.test(t) ? t : null;
};
const clock = (v: FormDataEntryValue | null) => {
  const t = text(v, 8);
  return t && /^\d{2}:\d{2}(:\d{2})?$/.test(t) ? t : null;
};

/** Turns a submitted form into a row, or an error message the visitor can act on. */
export function toRow(kind: Exclude<FormKind, "click">, f: FormData): { row: Record<string, unknown> } | { error: string } {
  const email = text(f.get("email"), 254);
  if (!email || !EMAIL.test(email)) return { error: "Please check your email address." };
  if (kind === "waitlist") {
    const city = text(f.get("city"), 60);
    if (!city) return { error: "Please add your city or ZIP." };
    return { row: { city, email, page: text(f.get("page"), 200) } };
  }
  const organizer = text(f.get("organizer"), 120);
  const name = text(f.get("name"), 120);
  const role = text(f.get("role"), 120);
  const city = text(f.get("city"), 80);
  if (!organizer || !name || !role || !city) return { error: "Please fill in the parts marked as needed." };
  if (f.get("runsEvents") !== "on" || f.get("consent") !== "on") return { error: "Please tick both boxes under Your OK." };
  return {
    row: {
      organizer, name, role, email, city,
      website: link(f.get("website"), 500),
      calendar_url: link(f.get("calendarUrl")),
      eventbrite_url: link(f.get("eventbriteUrl"), 500),
      title: text(f.get("title"), 200),
      event_date: day(f.get("date")),
      end_date: day(f.get("endDate")),
      start_time: clock(f.get("startTime")),
      end_time: clock(f.get("endTime")),
      place: text(f.get("place"), 300),
      keyword: text(f.get("keyword"), 80),
      price: text(f.get("price"), 40),
      url: link(f.get("url")),
      description: text(f.get("description"), 600),
      runs_events: true,
      consent: true,
      consent_version: EVENT_CONSENT_VERSION,
    },
  };
}

const TABLE: Record<FormKind, string> = { waitlist: "waitlist_signups", event: "event_submissions", click: "link_clicks" };

/** Adds one row. Returns true when Supabase saved it. */
export async function saveRow(kind: FormKind, row: Record<string, unknown>): Promise<boolean> {
  if (!URL_ || !KEY) return false;
  const res = await fetch(`${URL_}/rest/v1/${TABLE[kind]}`, {
    method: "POST",
    headers: { apikey: KEY, "Content-Type": "application/json", Prefer: "return=minimal" },
    body: JSON.stringify(row),
    cache: "no-store",
  });
  if (!res.ok) console.error(`forms: ${kind} save failed`, res.status, await res.text().catch(() => ""));
  return res.ok;
}
