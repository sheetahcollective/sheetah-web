// Sample collections for the preview, in the app designs' shape: a hand-built
// list with a first-person intro, and a row for each partner.
// Every name here is invented. None is a real business.

import type { Glyph } from "@/components/Art";

export type SamplePartner = { name: string; kind: string; line: string; mi: number; q: string; glyph: Glyph; tint: string };
export type Collection = {
  slug: string;
  title: string;
  line: string;
  intro: string;
  tile: string;
  glyph: Glyph;
  partners: SamplePartner[];
};

const P = {
  slowTide: { name: "Slow Tide Sound Room", kind: "Studio", line: "Sound bath, evenings", mi: 6, q: "Sound bath", glyph: "wave", tint: "tint-1" },
  hollowOak: { name: "Hollow Oak Studio", kind: "Practitioner", line: "Sound healing, one to one", mi: 4, q: "Sound healing", glyph: "moon", tint: "tint-2" },
  lantern: { name: "Lantern & Moth", kind: "Shop", line: "Crystals, tarot nights", mi: 6, q: "Crystal shop", glyph: "eye", tint: "tint-3" },
  thistle: { name: "Thistle & Smoke", kind: "Shop", line: "Loose-leaf herbs, candles", mi: 3, q: "Herb shop", glyph: "leaf", tint: "tint-2" },
  stillWater: { name: "Still Water Reiki", kind: "Practitioner", line: "Reiki, first visits welcome", mi: 4, q: "Reiki", glyph: "sun", tint: "tint-1" },
  juniper: { name: "The Juniper Room", kind: "Studio", line: "Yoga nidra, Sunday nights", mi: 8, q: "Yoga", glyph: "moon", tint: "tint-3" },
  copper: { name: "Copper Kettle Herbs", kind: "Shop", line: "Sleep teas, blended to order", mi: 5, q: "Herb shop", glyph: "leaf", tint: "tint-1" },
  northlight: { name: "Northlight Breathwork", kind: "Practitioner", line: "Breathwork, small groups", mi: 7, q: "Breathwork", glyph: "wave", tint: "tint-2" },
  morningStar: { name: "Morning Star Tarot", kind: "Practitioner", line: "Tarot, gentle with beginners", mi: 2, q: "Tarot reading", glyph: "star", tint: "tint-3" },
  fernFlint: { name: "Fern & Flint", kind: "Shop", line: "Crystals, by the piece", mi: 9, q: "Crystal shop", glyph: "star", tint: "tint-1" },
  velvetHour: { name: "The Velvet Hour", kind: "Circle", line: "Cacao circle, first Fridays", mi: 5, q: "Cacao ceremony", glyph: "sun", tint: "tint-2" },
  twoMoons: { name: "Two Moons Circle", kind: "Circle", line: "New and full moon circles", mi: 3, q: "Moon circle", glyph: "moon", tint: "tint-3" },
  riverbend: { name: "Riverbend Yoga", kind: "Studio", line: "Slow flow, no mirrors", mi: 4, q: "Yoga", glyph: "wave", tint: "tint-1" },
  owlHollow: { name: "Owl Hollow Apothecary", kind: "Shop", line: "Oils, salts, small batches", mi: 6, q: "Aromatherapy", glyph: "leaf", tint: "tint-2" },
  birchBrine: { name: "Birch & Brine", kind: "Retreat", line: "Lakeside sauna and cold plunge", mi: 94, q: "Wellness retreat", glyph: "wave", tint: "tint-3" },
  harborLight: { name: "Harbor Light Retreat", kind: "Retreat", line: "Weekend silence, by the water", mi: 132, q: "Wellness retreat", glyph: "sun", tint: "tint-1" },
  sparrow: { name: "Sparrow Sound", kind: "Practitioner", line: "Gong baths in old barns", mi: 61, q: "Sound bath", glyph: "wave", tint: "tint-2" },
  dipper: { name: "Little Dipper Books", kind: "Shop", line: "Astrology and moon books", mi: 3, q: "Metaphysical shop", glyph: "star", tint: "tint-3" },
  driftwood: { name: "Driftwood Meditation", kind: "Studio", line: "Drop-in sits, pay what you can", mi: 5, q: "Meditation", glyph: "moon", tint: "tint-1" },
  wildflower: { name: "Wildflower Reiki", kind: "Practitioner", line: "Reiki in a garden studio", mi: 48, q: "Reiki", glyph: "leaf", tint: "tint-2" },
} satisfies Record<string, SamplePartner>;

export const COLLECTIONS: Collection[] = [
  {
    slug: "cant-sleep",
    title: "For when you can't sleep.",
    line: "Sound, herbs, and one very good pillow spray.",
    intro: "I've been to all seven. None of them will promise you sleep, and I'd be wary of anyone who did. They're just the places that leave me quieter than I arrived.",
    tile: "tile-night",
    glyph: "moon",
    partners: [P.slowTide, P.juniper, P.copper, P.hollowOak, P.stillWater, P.owlHollow, P.driftwood],
  },
  {
    slug: "never-tried",
    title: "Never tried any of this.",
    line: "Kind to first-timers, and they say so.",
    intro: "Every one of these has told me they love a beginner. Nobody will make you chant. You can sit at the back.",
    tile: "tile-blush",
    glyph: "sun",
    partners: [P.stillWater, P.morningStar, P.riverbend, P.twoMoons, P.driftwood, P.lantern, P.northlight, P.velvetHour, P.thistle],
  },
  {
    slug: "worth-the-drive",
    title: "Worth the drive.",
    line: "Out of town, and you'll want the whole Saturday.",
    intro: "Pack a snack. These are an hour or more away, and each one is the reason for the trip, not a stop on the way.",
    tile: "tile-lilac",
    glyph: "wave",
    partners: [P.birchBrine, P.harborLight, P.sparrow, P.wildflower, P.fernFlint],
  },
  {
    slug: "moon-things",
    title: "Something for the moon.",
    line: "Circles, readings and a good almanac.",
    intro: "For the full-moon people, and the ones who'd like to be. Two circles, two readers and a bookshop that knows its houses.",
    tile: "tile-ink",
    glyph: "star",
    partners: [P.twoMoons, P.morningStar, P.dipper, P.lantern, P.velvetHour],
  },
  {
    slug: "a-gift",
    title: "A gift for someone woo.",
    line: "Small shops, things they'll keep.",
    intro: "For the friend who has everything except the right crystal. All shops, all small, all happy to wrap it.",
    tile: "tile-rose",
    glyph: "eye",
    partners: [P.lantern, P.fernFlint, P.thistle, P.owlHollow, P.dipper, P.copper],
  },
  {
    slug: "breathe-out",
    title: "When you need to breathe out.",
    line: "Breath, sound and a long lie-down.",
    intro: "For the weeks that are a lot. Nothing here asks much of you. Turn up, lie down, leave lighter.",
    tile: "tile-sand",
    glyph: "leaf",
    partners: [P.northlight, P.slowTide, P.juniper, P.driftwood, P.riverbend],
  },
];

export const collectionBySlug = (slug: string) => COLLECTIONS.find((c) => c.slug === slug);
