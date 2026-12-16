import type { MetadataRoute } from "next";
import { LAUNCHED, SITE_URL } from "@/lib/site";

// Until launch, ask every crawler to stay out (NEXT_PUBLIC_LAUNCHED is unset).
//
// After launch, the public pages are open to every crawler, and the search
// engines and AI assistants that send people to Sheetah are named one by one,
// so a rule added later for "*" can't shut them out by accident. Dashboards
// and preview forms stay out for everyone.
//
// Who reads what (checked Dec 16, 2026):
// - Googlebot: Google Search, AI Overviews, AI Mode. Google-Extended is a
//   separate yes/no for Gemini training and grounding.
// - Bingbot: Bing, Microsoft Copilot, and the web results many assistants use.
// - Applebot: Siri, Spotlight and Safari suggestions. Applebot-Extended is a
//   yes/no for Apple's model training.
// - OAI-SearchBot, ChatGPT-User: ChatGPT search and links people open from
//   ChatGPT. GPTBot: OpenAI training.
// - Claude-SearchBot, Claude-User: Claude's search and links. ClaudeBot: training.
// - PerplexityBot, Perplexity-User: Perplexity answers.
// - DuckAssistBot: DuckDuckGo's AI answers.
// Training crawlers are allowed on purpose: being part of what the models
// learn is part of becoming the answer on woobeing topics. Remove one from
// this list to opt it out.
const ASSISTANTS = [
  "Googlebot",
  "Google-Extended",
  "Bingbot",
  "Applebot",
  "Applebot-Extended",
  "OAI-SearchBot",
  "ChatGPT-User",
  "GPTBot",
  "Claude-SearchBot",
  "Claude-User",
  "ClaudeBot",
  "PerplexityBot",
  "Perplexity-User",
  "DuckAssistBot",
];

const PRIVATE = ["/member", "/partner/", "/partners/claim"];

export default function robots(): MetadataRoute.Robots {
  if (!LAUNCHED) return { rules: { userAgent: "*", disallow: "/" } };
  return {
    rules: [
      { userAgent: ASSISTANTS, allow: "/", disallow: PRIVATE },
      { userAgent: "*", allow: "/", disallow: PRIVATE },
    ],
    sitemap: `${SITE_URL}/sitemap.xml`,
    host: SITE_URL,
  };
}
