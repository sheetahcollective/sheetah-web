// Affiliate links, kept in one place. Each stays a placeholder (null) until
// the program approves Sheetah, and nothing on the site claims a commission
// until its link is set.

/**
 * Eventbrite through FlexOffers: pays for each new organizer's first paid
 * event. Sheetah plans to apply after launch (Feb 12). Once approved, paste
 * the FlexOffers tracking link for Eventbrite's organizer sign-up here.
 *
 * This link goes only on "Sell tickets with Eventbrite" for organizers. Never
 * on an event's own ticket link: Eventbrite's API terms want that to be the
 * plain event page.
 */
export const EVENTBRITE_ORGANIZER_AFFILIATE: string | null = null;

export const EVENTBRITE_HOME = "https://www.eventbrite.com/";

export function eventbriteOrganizerLink() {
  return { href: EVENTBRITE_ORGANIZER_AFFILIATE ?? EVENTBRITE_HOME, isAffiliate: Boolean(EVENTBRITE_ORGANIZER_AFFILIATE) };
}
