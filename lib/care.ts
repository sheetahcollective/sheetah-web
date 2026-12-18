// Real care beside the woo (Mary, Dec 18, 2026, on a call): when someone searches
// something health-adjacent, like "trouble sleeping", show the woo as usual, then a
// soft card at the bottom pointing to real care near them. Her line for it:
// "Crystals and a checkup. Why not both?"
//
// Rules she agreed with:
//   - Suggest, never diagnose. The card names a kind of doctor, nothing more.
//   - No health records. Nothing typed here is stored or sent anywhere; the words
//     are only read in the page to pick the card.
//   - Crisis words never get this card. They get the 988 / 911 card instead.
//
// The doctor finder is a plain Google Maps search for now (Maps URLs, no key and
// nothing sent from Sheetah). Swap DOCTOR_FINDER when Mary picks a provider.

import { keywordBySlug, type Keyword } from "@/lib/keywords";

/** Words that mean someone may be in danger. Then only the 988 / 911 card shows. */
export const DANGER =
  /suicid|kill myself|\bend (it all|my life)|want to die|don'?t want to (live|be here)|self.?harm|hurt myself|overdose/i;

export function isCrisis(text: string | undefined | null): boolean {
  return !!text && DANGER.test(text);
}

export type CareTopic = {
  id: string;
  /** Who to see, in plain words: "sleep doctor". */
  who: string;
  /** One soft line about why. Never a diagnosis. */
  line: string;
  /** The woo practice to show first when the words aren't a practice themselves. */
  practice: string;
};

// Most specific first. Each pattern runs on lower-cased words.
const TOPICS: [RegExp, CareTopic][] = [
  [/\bsleep|insomnia|awake at night|can'?t switch off at night|restless nights?/, {
    id: "sleep", who: "sleep doctor", practice: "sound-bath",
    line: "If sleep keeps slipping away, a sleep doctor can look at what's behind it.",
  }],
  [/my period|period pain|\bcramps\b|\bpms\b|menopaus|perimenopaus|hormon|fertility|pregnan/, {
    id: "hormones", who: "OB-GYN", practice: "womens-circle",
    line: "An OB-GYN can talk through what your body's doing and what might help.",
  }],
  [/anxi|stress|panic|overwhelm|burn(ed|t)? ?out|\bworr(y|ied|ying)\b|nervous|can'?t switch off|on edge/, {
    id: "stress", who: "therapist", practice: "breathwork",
    line: "A therapist can help you sort through what's been weighing on you.",
  }],
  [/depress|feeling (sad|down|low|empty)|low mood|\bsad\b|hopeless|heavy heart/, {
    id: "mood", who: "therapist", practice: "moon-circle",
    line: "A therapist can be a steady person to talk it through with.",
  }],
  [/migraine|headache|back pain|neck pain|joint|arthritis|sciatica|chronic pain|\bpain\b|aching|\bsore\b/, {
    id: "pain", who: "doctor", practice: "massage",
    line: "A doctor can check what's behind the pain, so the rest can do its thing.",
  }],
  [/fatigue|exhausted|always tired|so tired|no energy|low energy|brain fog/, {
    id: "tired", who: "doctor", practice: "reiki",
    line: "A doctor can check the everyday things that wear your energy down.",
  }],
  [/digest|bloat|stomach|\bibs\b|nausea|heartburn/, {
    id: "tummy", who: "doctor", practice: "meditation",
    line: "A doctor can check what your stomach's trying to tell you.",
  }],
  [/blood pressure|palpitation|heart racing|diabet|cancer|chronic illness|symptom|diagnos|\bsick\b|\billness\b/, {
    id: "health", who: "doctor", practice: "reiki",
    line: "Your doctor is the one to check in with about this, alongside anything here.",
  }],
];

/** The care topic for what someone typed or picked, or null. Never for crisis words. */
export function careTopicFor(text: string | undefined | null): CareTopic | null {
  if (!text || isCrisis(text)) return null;
  const t = text.toLowerCase().replace(/[’]/g, "'");
  const hit = TOPICS.find(([re]) => re.test(t));
  return hit ? hit[1] : null;
}

/** The woo practice to start from when the words name a feeling, not a practice. */
export function practiceFor(topic: CareTopic): Keyword | undefined {
  return keywordBySlug(topic.practice);
}

/** A public doctor finder near the place they gave, or near them. Nothing is sent from Sheetah. */
export function doctorFinder(topic: CareTopic, place?: string): string {
  const near = place?.trim() ? `near ${place.trim()}` : "near me";
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${topic.who} ${near}`)}`;
}

/** Free and low-cost help by ZIP code (food, bills, clinics), for anyone without insurance. */
export const LOW_COST_HELP = "https://www.findhelp.org/";
