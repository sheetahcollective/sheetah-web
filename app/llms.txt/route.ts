import { BRAND, LAUNCHED, SITE_URL, absolute } from "@/lib/site";
import { publishedPages } from "@/lib/library";
import { GLOSSARY_REVIEWED } from "@/lib/glossary";

// /llms.txt: a short plain-text guide to Sheetah for AI assistants, following
// the llmstxt.org proposal. Few assistants read it yet; it costs nothing and
// repeats the same brand facts as everywhere else. Empty until launch.
export const dynamic = "force-static";

export function GET() {
  if (!LAUNCHED) return new Response("", { status: 404 });
  const lib = publishedPages();
  const lines = [
    `# ${BRAND.name}`,
    "",
    `> ${BRAND.description}`,
    "",
    `- Website: ${SITE_URL}`,
    "- Searching, saving and Ask Sheetah matching are free for everyone.",
    "- Woobeing is Sheetah's word for wellness, spirituality and metaphysics together.",
    "- Sheetah ranks matches by fit, never by who paid. Sponsored spots are always labeled as ads.",
    "- Sheetah is not a medical, mental health or crisis service. These practices can complement care but don't replace it.",
    "",
    "## Main pages",
    "",
    `- [Search](${absolute("/search")}): woobeing practitioners, studios, shops and events anywhere in the U.S.`,
    `- [Michigan directory](${absolute("/listings")}): businesses across Michigan.`,
    `- [Ask Sheetah](${absolute("/ask")}): free matching, starting in Michigan.`,
    `- [For partners](${absolute("/partners")}): how practitioners and shops list for free.`,
    `- [Journal](${absolute("/blog")}): articles on woobeing practices.`,
  ];
  if (lib.length || GLOSSARY_REVIEWED) {
    lines.push("", "## Woobeing library", "");
    if (GLOSSARY_REVIEWED) lines.push(`- [Woobeing glossary, A to Z](${absolute("/glossary")})`);
    for (const p of lib) lines.push(`- [${p.title}](${absolute(p.path)}): ${p.description}`);
  }
  return new Response(`${lines.join("\n")}\n`, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
