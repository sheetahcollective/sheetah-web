// Michigan events for the website. The list comes from data/events.json,
// which the daily job (scripts/events/update-events.ts) keeps up to date.
// Whether an event is upcoming or archived is worked out from the clock, so
// it moves to the archive at 11:59 PM Michigan time on its end date.

import data from "@/data/events.json";
import { archiveAt, isArchived, norm, type SheetahEvent } from "@/lib/events/core";
import { keywordBySlug } from "@/lib/keywords";

const store = data as unknown as { updated: string; events: SheetahEvent[] };

export const EVENTS: SheetahEvent[] = store.events;
export const EVENTS_UPDATED = store.updated;
export const HAS_SAMPLE_EVENTS = EVENTS.some((e) => e.sample);
export const HAS_EVENTBRITE_EVENTS = EVENTS.some((e) => e.source.kind === "eventbrite");

const byStart = (a: SheetahEvent, b: SheetahEvent) => +new Date(a.start) - +new Date(b.start);

export function upcomingEvents(now: Date | number = Date.now()) {
  return EVENTS.filter((e) => !isArchived(e, now)).sort(byStart);
}

/** Past events, newest first. Never deleted. */
export function archivedEvents(now: Date | number = Date.now()) {
  return EVENTS.filter((e) => isArchived(e, now)).sort((a, b) => byStart(b, a));
}

export function eventById(id: string) {
  return EVENTS.find((e) => e.id === id);
}

/** Up to `n` upcoming events for a keyword: the same practice first (by kind or by name), then the same family. */
export function eventsFor(keyword: { slug: string; group: string; label?: string; aliases?: string[] }, n = 3, now: Date | number = Date.now()) {
  const up = upcomingEvents(now).filter((e) => !e.cancelled);
  const words = [keyword.label, ...(keyword.aliases ?? [])].filter(Boolean).map((w) => ` ${norm(w!)} `);
  const named = (e: SheetahEvent) => words.some((w) => ` ${norm(e.title)} `.includes(w));
  const same = up.filter((e) => e.keyword === keyword.slug || named(e));
  const near = up.filter((e) => !same.includes(e) && e.group === keyword.group);
  return [...same, ...near].slice(0, n);
}

export const keywordLabel = (slug: string) => keywordBySlug(slug)?.label ?? slug;

export function priceLabel(e: SheetahEvent) {
  if (!e.price) return "Price on the organizer's page";
  if (e.price.free || e.price.min === 0) return e.price.max ? `Free to $${e.price.max}` : "Free";
  return e.price.max ? `$${e.price.min} to $${e.price.max}` : `$${e.price.min}`;
}

export function placeLabel(e: SheetahEvent) {
  if (e.online) return "Online";
  if (!e.venue) return "Michigan";
  return [e.venue.name, `${e.venue.city}, MI`].filter(Boolean).join(" · ");
}

export { archiveAt, isArchived };
