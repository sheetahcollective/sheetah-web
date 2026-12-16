// The A to Z woobeing glossary at /glossary. One plain sentence or two per
// term: what it is, not what it does for your health. Where a term is also a
// search keyword, `search` links it to Sheetah search; `library` links a
// library topic once one exists.
//
// Mary approves the glossary before launch, along with the library. Until
// GLOSSARY_REVIEWED is true the page shows a draft banner and stays out of
// search engines, the sitemap and /llms.txt.
export const GLOSSARY_REVIEWED = false;

export type Term = { term: string; slug: string; definition: string; search?: string; library?: string };

export const GLOSSARY: Term[] = [
  { term: "Akashic records", slug: "akashic-records", definition: "A spiritual idea of a record of every soul's thoughts, words and actions. In a reading, a practitioner says they access it to answer your questions.", search: "akashic-records" },
  { term: "Altar", slug: "altar", definition: "A small space set aside for intention, prayer or reflection, often holding candles, crystals, photos or things from nature." },
  { term: "Astrology", slug: "astrology", definition: "The practice of reading meaning into the positions of the sun, moon and planets, often through a birth chart. An astrology reading walks you through yours.", search: "astrology-reading" },
  { term: "Aura", slug: "aura", definition: "In spiritual traditions, a field of energy or color some people say surrounds each person. Aura readings and aura photos are offered at some metaphysical shops." },
  { term: "Ayurveda", slug: "ayurveda", definition: "A traditional system of health from India that groups people by three doshas and uses diet, herbs, routine and massage to bring them into balance.", search: "ayurveda" },
  { term: "Birth chart", slug: "birth-chart", definition: "A map of where the sun, moon and planets were at the moment and place you were born. Also called a natal chart." },
  { term: "Breathwork", slug: "breathwork", definition: "Guided breathing practices, done alone or in a group, that change the pace and depth of your breath on purpose.", search: "breathwork" },
  { term: "Cacao ceremony", slug: "cacao-ceremony", definition: "A gathering built around drinking warm ceremonial cacao, usually with intention setting, music or meditation.", search: "cacao-ceremony" },
  { term: "Chakras", slug: "chakras", definition: "Seven energy centers along the spine in yoga and tantric traditions, each linked to a color and part of life. Chakra balancing is a session that works with them.", search: "chakra-balancing" },
  { term: "Crystal healing", slug: "crystal-healing", definition: "Placing or holding crystals and stones on or near the body with an intention. Crystal shops sell the stones and some offer sessions.", search: "crystal-healing", library: "crystals" },
  { term: "Energy healing", slug: "energy-healing", definition: "An umbrella term for practices, such as reiki, where a practitioner says they work with the body's energy, often with light touch or hands held above the body.", search: "energy-healing" },
  { term: "Full moon", slug: "full-moon", definition: "The moon phase when the whole face is lit. In many circles it's a time for release, gratitude and moon circles." },
  { term: "Grounding", slug: "grounding", definition: "Practices meant to help you feel present and steady in your body, like slow breathing, walking barefoot or a short meditation." },
  { term: "Intention", slug: "intention", definition: "A short statement of what you want to focus on or call in, often set at the start of a ritual, circle or session." },
  { term: "Manifesting", slug: "manifesting", definition: "The practice of focusing your thoughts, words and actions on a goal, often with journaling, visualizing or rituals." },
  { term: "Mediumship", slug: "mediumship", definition: "A reading where a practitioner says they connect with people who have died and pass on messages.", search: "mediumship" },
  { term: "Meditation", slug: "meditation", definition: "Practices for training attention and awareness, like focusing on the breath, a sound or a guided voice.", search: "meditation" },
  { term: "Moon circle", slug: "moon-circle", definition: "A small group gathering held around the new or full moon, usually with sharing, intention setting and ritual.", search: "moon-circle" },
  { term: "New moon", slug: "new-moon", definition: "The moon phase when the moon isn't visible. In many circles it's a time for new starts and setting intentions." },
  { term: "Reiki", slug: "reiki", definition: "A practice from Japan where a practitioner places their hands lightly on or just above you, with the aim of supporting your own healing response.", search: "reiki", library: "reiki" },
  { term: "Retrograde", slug: "retrograde", definition: "When a planet appears to move backward in the sky from Earth's view. Mercury retrograde is the one people talk about most in astrology." },
  { term: "Sage smudging", slug: "smudging", definition: "Burning dried herbs, such as sage, to cleanse a space. White sage is sacred to some Native American peoples, so many shops suggest other herbs or ethically sourced bundles." },
  { term: "Sound bath", slug: "sound-bath", definition: "A session where you lie down and listen to instruments like singing bowls, gongs and chimes played around you.", search: "sound-bath", library: "sound-healing" },
  { term: "Tarot", slug: "tarot", definition: "A deck of 78 cards used for reflection and divination. In a reading, a reader lays out cards and talks through what they might mean for your question.", search: "tarot-reading" },
  { term: "Woobeing", slug: "woobeing", definition: "A word Sheetah coined for wellness, spirituality and metaphysics together: the practices, people and places where they meet." },
];
