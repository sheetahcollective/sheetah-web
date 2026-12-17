// Where the visitor is, roughly. Safe to use in the browser and on the server.
//
// Dec 17, 2026 (Mary): everyone gets matched from day one; Michigan is where
// Sheetah can vouch for the match and book it. So the site needs to know, at
// least roughly, whether someone is in Michigan, and let them change it.
//
// Two sources, in this order:
//   1. What the visitor typed (a city, "City, ST" or a ZIP). Kept in their own
//      browser only (localStorage), never sent to a server for storage.
//   2. A rough guess from their internet connection, made by the host
//      (Vercel's city and state request headers, see app/api/where). No
//      permission prompt, and the site doesn't ask for exact location.

import { MI_CITIES } from "./mi-cities";

export type Place = {
  /** What we show: "Detroit, MI", "Austin, TX", "ZIP 10001". */
  label: string;
  /** Two-letter state code when we know it. */
  region?: string;
  zip?: string;
  /** "auto" = guessed from the connection, "typed" = the visitor said so. */
  source: "auto" | "typed";
};

const STATES: Record<string, string> = {
  AL: "Alabama", AK: "Alaska", AZ: "Arizona", AR: "Arkansas", CA: "California", CO: "Colorado", CT: "Connecticut",
  DE: "Delaware", DC: "District of Columbia", FL: "Florida", GA: "Georgia", HI: "Hawaii", ID: "Idaho", IL: "Illinois",
  IN: "Indiana", IA: "Iowa", KS: "Kansas", KY: "Kentucky", LA: "Louisiana", ME: "Maine", MD: "Maryland",
  MA: "Massachusetts", MI: "Michigan", MN: "Minnesota", MS: "Mississippi", MO: "Missouri", MT: "Montana",
  NE: "Nebraska", NV: "Nevada", NH: "New Hampshire", NJ: "New Jersey", NM: "New Mexico", NY: "New York",
  NC: "North Carolina", ND: "North Dakota", OH: "Ohio", OK: "Oklahoma", OR: "Oregon", PA: "Pennsylvania",
  RI: "Rhode Island", SC: "South Carolina", SD: "South Dakota", TN: "Tennessee", TX: "Texas", UT: "Utah",
  VT: "Vermont", VA: "Virginia", WA: "Washington", WV: "West Virginia", WI: "Wisconsin", WY: "Wyoming",
  PR: "Puerto Rico",
};
const BY_NAME = Object.fromEntries(Object.entries(STATES).map(([code, name]) => [name.toLowerCase(), code]));
const MI_SET = new Set(MI_CITIES.map((c) => c.toLowerCase()));

const titleCase = (s: string) =>
  s
    .toLowerCase()
    .replace(/\b([a-z])/g, (m) => m.toUpperCase())
    .replace(/\bSte\b/g, "Ste")
    .trim();

/** Turns what someone typed into a Place, or null when it's empty or too long to be a place. */
export function parsePlace(input: string | null | undefined): Place | null {
  const raw = (input ?? "").replace(/\s+/g, " ").trim();
  if (!raw || raw.length > 60) return null;

  const zip = raw.match(/^\d{5}(?:-\d{4})?$/);
  if (zip) {
    const z = raw.slice(0, 5);
    // Every U.S. ZIP from 48001 to 49999 is in Michigan.
    return { label: `ZIP ${z}`, zip: z, region: /^4[89]/.test(z) ? "MI" : undefined, source: "typed" };
  }

  // "City, ST", "City ST", "City, State" or just "City"
  const m = raw.match(/^(.*?)[,\s]+([A-Za-z]{2}|[A-Za-z .]{4,})$/);
  if (m) {
    const tail = m[2].trim();
    const code = tail.length === 2 ? tail.toUpperCase() : BY_NAME[tail.toLowerCase()];
    if (code && STATES[code] && m[1].trim()) {
      return { label: `${titleCase(m[1].replace(/,$/, ""))}, ${code}`, region: code, source: "typed" };
    }
  }
  const city = titleCase(raw.replace(/,$/, ""));
  if (MI_SET.has(city.toLowerCase())) return { label: `${city}, MI`, region: "MI", source: "typed" };
  return { label: city, source: "typed" };
}

/** The connection's guess, from the host's city and state headers. U.S. only. */
export function placeFromGeo(geo: { city?: string; region?: string; country?: string } | null | undefined): Place | null {
  if (!geo || geo.country !== "US" || !geo.city) return null;
  const region = geo.region && STATES[geo.region] ? geo.region : undefined;
  return { label: region ? `${geo.city}, ${region}` : geo.city, region, source: "auto" };
}

/** True when the place is in Michigan. Unknown places count as outside it. */
export function inMichigan(p: Place | null | undefined): boolean {
  return p?.region === "MI";
}
