// Sample member data for the dashboard preview. Not a real person.
export const MEMBER = {
  first: "Jess",
  initials: "JM",
  name: "Jess M.",
  email: "jess@example.com",
  points: 55,
  earned: 70,
  redeemed: 15,
};

// Tier names are an open decision (see lib/decisions.ts: tierNames).
export const TIERS = [
  { pts: 0, name: "Starter", perks: "Just getting started." },
  { pts: 40, name: "Reward Collector", perks: "Extra 10% off one booking." },
  { pts: 75, name: "Wellness Seeker", perks: "Extra 15% off one booking. A weekly wellness tip." },
  { pts: 300, name: "Wellness Enthusiast", perks: "Extra 20% off one booking. Monthly swag." },
  { pts: 600, name: "Champion", perks: "A free session. Premium swag. A one-to-one consult." },
];

export function tierFor(points: number) {
  let current = TIERS[0];
  for (const t of TIERS) if (points >= t.pts) current = t;
  const next = TIERS.find((t) => t.pts > points);
  return { current, next };
}

export const WARRIORS = [
  { initials: "HO", name: "Hollow Oak Studio", line: "Sound healing · 4 mi" },
  { initials: "LM", name: "Lantern & Moth", line: "Tarot and astrology · 6 mi" },
  { initials: "TS", name: "Thistle & Smoke", line: "Candles and herbs · 3 mi" },
];

export const EARN = [
  { title: "Sign up for emails", pts: 10, line: "Tips and what's on, once a week.", done: true },
  { title: "Sign up for texts", pts: 10, line: "Reminders before your bookings.", done: true },
  { title: "Add your ZIP code", pts: 10, line: "So things near you show first.", done: false, cta: "Add it" },
  { title: "Refer a friend", pts: 50, line: "When they join, you both get points.", done: false, cta: "Invite" },
  { title: "Add your birthday", pts: 10, line: "Your horoscope, and a birthday treat.", done: false, cta: "Add it" },
];

export const FREEBIES = [
  { title: "Selenite charging wand", from: "Lantern & Moth · 6 mi", left: "18 of 20 left" },
  { title: "Palo santo, three sticks", from: "Thistle & Smoke · 3 mi", left: "11 of 15 left" },
  { title: "New moon journal guide", from: "Sheetah · download", left: "Unlimited" },
];

export const SAVED_SEARCHES = ["Sound bath near Royal Oak, MI", "Reiki near Ferndale, MI", "Moon circle near Detroit, MI"];

export const POINTS_HISTORY = [
  { date: "Dec 14", what: "Redeemed $5 off a booking", pts: -15 },
  { date: "Dec 11", what: "A friend joined with your link", pts: 50 },
  { date: "Dec 9", what: "Signed up for texts", pts: 10 },
  { date: "Dec 9", what: "Signed up for emails", pts: 10 },
];
