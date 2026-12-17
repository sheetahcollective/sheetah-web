import type { QA } from "@/lib/schema";

// Short, complete answers for the main pages. These are what AI assistants and
// voice answers read out, so each one answers the question in its first
// sentence and stands alone. Keep them true to what the site does today, and
// never promise a health outcome.

export const HOME_FAQ: QA[] = [
  {
    q: "What is Sheetah?",
    a: "Sheetah is a free search for woobeing anywhere in the U.S. You can find sound baths, reiki, tarot readings, breathwork, moon circles, retreats, places to stay, crystal shops and the people who offer them in one place. Ask Sheetah matches anyone in the U.S. In Michigan, matches are Sheetah Verified partners you can book on the site.",
  },
  {
    q: "Is Sheetah free to use?",
    a: "Yes. Searching, saving and Ask Sheetah matching are free for everyone, always. Businesses can list for free too, and can choose a paid plan for extra tools.",
  },
  {
    q: "How do I find a sound bath near me?",
    a: "Type \"sound bath\" and your city or zip code into Sheetah's search. You'll see practitioners, studios and events near you, with featured Michigan businesses shown first where they fit.",
  },
  {
    q: "What does woobeing mean?",
    a: "Woobeing is Sheetah's word for the mystical side of wellbeing: practices like reiki, sound healing, tarot, astrology, crystals, breathwork and moon circles. These practices can complement medical care, but they don't replace it.",
  },
];

export const ASK_FAQ: QA[] = [
  {
    q: "What is Ask Sheetah?",
    a: "Ask Sheetah is a free matching tool. You say how you feel and when you're free, and Sheetah suggests a practitioner, class or circle, with the reason it picked each one. It works anywhere in the U.S.: Michigan partners Sheetah has checked come first, including ones who meet online, and a few picks found on the web are added and labeled as such.",
  },
  {
    q: "How does Ask Sheetah know where I am?",
    a: "Sheetah makes a rough guess at your city from your internet connection, without asking for your exact location, and shows it as \"Near\" your city. Choose Change to type a different city or ZIP code. What you type is kept in your own browser on that device.",
  },
  {
    q: "Do I need to know what a practice is called?",
    a: "No. Ask Sheetah starts with how you feel, like stressed, stuck or curious, and suggests practices that fit. Each suggestion explains what the practice is in plain words.",
  },
  {
    q: "Is Ask Sheetah medical or mental health advice?",
    a: "No. Ask Sheetah suggests wellbeing practices that can complement care from a doctor or therapist, never replace it. If you're in danger or thinking about ending your life, call or text 988 in the U.S., or 911 in an emergency.",
  },
];

export const PARTNERS_FAQ: QA[] = [
  {
    q: "How do I list my business on Sheetah?",
    a: "Find your business in Sheetah's Michigan directory and choose Claim this listing, or apply to join from the For partners page. A basic listing is free, and you can add photos, hours, specialties and a booking link.",
  },
  {
    q: "Does a listing on Sheetah cost anything?",
    a: "No. A basic listing is free for every practitioner, studio, shop and maker. Paid plans add tools like a dashboard and a richer profile, and sponsored spots are always labeled as ads.",
  },
  {
    q: "How does Sheetah help my business show up in AI and voice search?",
    a: "Each Sheetah listing describes your business in the structured format that search engines and AI assistants read. Keeping your name, address, phone and hours the same on Sheetah, Google, Apple Maps and Yelp helps assistants trust and recommend you.",
  },
];

export const LISTINGS_FAQ: QA[] = [
  {
    q: "What is in Sheetah's Michigan directory?",
    a: "Sheetah's Michigan directory lists massage and spa businesses, yoga and meditation studios, and metaphysical, psychic and energy practitioners across the state, with their city and phone number. Businesses can claim their listing for free.",
  },
  {
    q: "How do I know a Michigan business is real?",
    a: "A Vetted badge means Sheetah has checked the business directly. Listings without it show public details only, so call ahead to confirm hours, prices and what's offered before you go.",
  },
];

export const SEARCH_FAQ: QA[] = [
  {
    q: "What can I search for on Sheetah?",
    a: "You can search for woobeing practices, people and places anywhere in the U.S., such as sound baths, reiki, tarot, astrology, breathwork, moon circles, retreats, places to stay, crystal shops, herbalists and things to buy like crystals, tarot decks and candles. Sheetah suggests the closest match if a word isn't on its list.",
  },
  {
    q: "Does Sheetah search the whole country?",
    a: "Yes. Search and Ask Sheetah matching cover the whole U.S. Sheetah Verified partners, booking and local events start in Michigan and will grow from there.",
  },
];
