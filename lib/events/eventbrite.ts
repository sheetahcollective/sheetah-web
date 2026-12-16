// Reads one organizer's upcoming public events from the Eventbrite API.
//
// Eventbrite closed its public event search in 2019. What still works is
// listing the events of an organization we know, with a free private token.
// Eventbrite's API terms ask for each organizer's clear consent first, a
// direct link to the event's Eventbrite page (no "nofollow"), and no storing
// of past events unless the organizer allows it. The submit form asks for
// both, so only organizers who said yes are listed in data/event-sources.json.
//
// The token is EVENTBRITE_TOKEN, kept as a GitHub Actions secret. It never
// goes in the code or reaches the browser.

import type { EventSource, RawEvent } from "./core.ts";

type EbEvent = {
  id: string;
  name?: { text?: string };
  summary?: string;
  description?: { text?: string };
  url?: string;
  start?: { utc?: string };
  end?: { utc?: string };
  status?: string;
  online_event?: boolean;
  is_free?: boolean;
  listed?: boolean;
  venue?: { name?: string; address?: { address_1?: string; city?: string; region?: string } };
  organizer?: { name?: string };
  ticket_availability?: { minimum_ticket_price?: { major_value?: string }; maximum_ticket_price?: { major_value?: string } };
};

export async function fetchEventbrite(source: EventSource, token: string): Promise<RawEvent[]> {
  if (!source.organizationId || !/^\d+$/.test(source.organizationId)) throw new Error("Eventbrite source needs a numeric organizationId");
  const out: RawEvent[] = [];
  let continuation = "";
  for (let page = 0; page < 10; page++) {
    const url = new URL(`https://www.eventbriteapi.com/v3/organizations/${source.organizationId}/events/`);
    url.searchParams.set("status", "live,started,canceled");
    url.searchParams.set("time_filter", "current_future");
    url.searchParams.set("expand", "venue,organizer,ticket_availability");
    url.searchParams.set("page_size", "50");
    if (continuation) url.searchParams.set("continuation", continuation);
    const res = await fetch(url, { headers: { Authorization: `Bearer ${token}` }, signal: AbortSignal.timeout(20_000) });
    if (!res.ok) throw new Error(`Eventbrite answered ${res.status}`);
    const data = (await res.json()) as { events?: EbEvent[]; pagination?: { has_more_items?: boolean; continuation?: string } };
    for (const e of data.events ?? []) {
      if (e.listed === false || !e.start?.utc) continue; // private events stay private
      const min = Number(e.ticket_availability?.minimum_ticket_price?.major_value);
      const max = Number(e.ticket_availability?.maximum_ticket_price?.major_value);
      out.push({
        uid: `eventbrite-${e.id}`,
        title: e.name?.text ?? "",
        start: new Date(e.start.utc),
        end: new Date(e.end?.utc ?? e.start.utc),
        description: e.summary || e.description?.text,
        url: e.url,
        online: e.online_event,
        venue: e.venue?.address
          ? { name: e.venue.name, street: e.venue.address.address_1, city: e.venue.address.city, region: e.venue.address.region }
          : undefined,
        price: e.is_free ? { min: 0, free: true } : Number.isFinite(min) ? { min, max: Number.isFinite(max) && max > min ? max : undefined } : undefined,
        cancelled: e.status === "canceled",
        organizerName: e.organizer?.name,
      });
    }
    if (!data.pagination?.has_more_items || !data.pagination.continuation) break;
    continuation = data.pagination.continuation;
  }
  return out;
}
