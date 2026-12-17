// Open decisions. Every page shows these as yellow "[to decide]" marks until
// they are settled. To settle one, set `value` and the mark is replaced by the
// value everywhere it appears.

export type DecisionKey =
  | "cutRate"
  | "eventLimit"
  | "memberPlan"
  | "tierNames"
  | "memberDiscount"
  | "addOnMenu"
  | "listingsShown"
  | "bookingFee"
  | "giveaways"
  | "reviewPoints";

type Decision = { label: string; value: string | null; options: string };

export const DECISIONS: Record<DecisionKey, Decision> = {
  cutRate: {
    label: "Sheetah's cut on sales",
    value: null,
    options: "15% is proposed in the strategic plan",
  },
  eventLimit: {
    label: "Event limit on the free listing",
    value: null,
    options: "no cap, or the prototype's 3 events a year",
  },
  memberPlan: {
    label: "Paid member plan",
    value: null,
    options: "none, $29 a year, or Sheetah+ at $9.99 a month",
  },
  tierNames: {
    label: "Reward tier names",
    value: null,
    options: "Starter to Champion, or crystal names like Quartz, Amethyst, Moonstone",
  },
  memberDiscount: {
    label: "Member discount",
    value: null,
    options: "the prototype offers up to 45% off events",
  },
  addOnMenu: {
    label: "Add-on services menu for partners",
    value: null,
    options: "keep, keep only social posts, or drop",
  },
  listingsShown: {
    label: "Which Michigan listings to show",
    value: null,
    options: "all 341, or only the 45 checked. Switch with SHOW_LISTINGS in lib/listings.ts",
  },
  bookingFee: {
    label: "Booking fee at checkout",
    value: null,
    options: "none, or a small flat fee per booking (the app screens show it as an amount to set)",
  },
  giveaways: {
    label: "Monthly free things and claim codes",
    value: null,
    options: "the app designs show shops giving something away each month, claimed with a code shown at the counter; keep, change or drop",
  },
  reviewPoints: {
    label: "Points for visits and reviews",
    value: null,
    options: "the app designs give +25 for a review and tiers like Moonstone; keep, change or drop",
  },
};
