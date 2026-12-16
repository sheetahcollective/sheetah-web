import fs from "node:fs";
import path from "node:path";
import { marked } from "marked";

// The woobeing library: one hub page per topic, plus short answer pages under
// it. Built so AI assistants and voice search can quote Sheetah.
//
//   content/library/<topic>/_hub.md      -> /library/<topic>
//   content/library/<topic>/<slug>.md    -> /library/<topic>/<slug>
//
// Front matter (between --- lines at the top):
//   title:        The page's question or topic, in the words people search.
//   description:  One or two sentences for search results (under 160 characters).
//   answer:       The short answer, 40 to 60 words, complete on its own. It's
//                 shown first on the page and read out by voice assistants.
//   keywords:     Comma-separated, from the closed keyword list where possible.
//   search:       Optional keyword slug for the "find it near you" link.
//   order:        Optional number to sort answers on a hub.
//   updated:      YYYY-MM-DD of the last real change or refresh.
//   author:       An id from lib/authors.ts (default: sheetah, the team).
//   reviewedBy:   An id from lib/authors.ts, once that person has checked it.
//   reviewed:     true once Mary has approved the page.
//
// Pages are drafts until `reviewed: true`. Drafts show a banner, are kept out
// of search engines, the sitemap and /llms.txt, and say so on the page.
//
// Health wording: describe what a practice is and what people say it's like.
// Never say it cures, treats or prevents anything, and say that it can
// complement medical or mental health care but doesn't replace it.
// End each page with a "## Sources" section linking the sources used.

export type LibraryPage = {
  topic: string;
  slug: string;
  path: string;
  title: string;
  description: string;
  answer: string;
  keywords: string[];
  search?: string;
  order: number;
  updated?: string;
  author: string;
  reviewedBy?: string;
  reviewed: boolean;
  html: string;
};

export type Topic = LibraryPage & { answers: LibraryPage[] };

const DIR = path.join(process.cwd(), "content", "library");

function parse(topic: string, file: string): LibraryPage {
  const full = path.join(DIR, topic, file);
  let src = fs.readFileSync(full, "utf8").replace(/^﻿/, "").replace(/\r\n/g, "\n");
  const meta: Record<string, string> = {};
  const fm = src.match(/^---\n([\s\S]*?)\n---\n/);
  if (fm) {
    for (const line of fm[1].split("\n")) {
      const m = line.match(/^([A-Za-z_]+):\s*(.*)$/);
      if (m) meta[m[1].toLowerCase()] = m[2].trim().replace(/^["']|["']$/g, "");
    }
    src = src.slice(fm[0].length);
  }
  const isHub = file === "_hub.md";
  const slug = isHub ? "" : file.replace(/\.md$/, "");
  return {
    topic,
    slug,
    path: isHub ? `/library/${topic}` : `/library/${topic}/${slug}`,
    title: meta.title || (slug || topic).replace(/-/g, " "),
    description: meta.description || meta.answer || "",
    answer: meta.answer || "",
    keywords: (meta.keywords || "").split(",").map((k) => k.trim()).filter(Boolean),
    search: meta.search || undefined,
    order: Number(meta.order) || 99,
    updated: meta.updated || undefined,
    author: meta.author || "sheetah",
    reviewedBy: meta.reviewedby || undefined,
    reviewed: meta.reviewed === "true",
    html: marked.parse(src, { async: false }) as string,
  };
}

function load(): Topic[] {
  if (!fs.existsSync(DIR)) return [];
  return fs
    .readdirSync(DIR, { withFileTypes: true })
    .filter((d) => d.isDirectory() && !d.name.startsWith("_") && fs.existsSync(path.join(DIR, d.name, "_hub.md")))
    .map((d) => {
      const hub = parse(d.name, "_hub.md");
      const answers = fs
        .readdirSync(path.join(DIR, d.name))
        .filter((f) => f.endsWith(".md") && !f.startsWith("_"))
        .map((f) => parse(d.name, f))
        .sort((a, b) => a.order - b.order || a.title.localeCompare(b.title));
      return { ...hub, answers };
    })
    .sort((a, b) => a.title.localeCompare(b.title));
}

export const TOPICS: Topic[] = load();

export function topicBySlug(topic: string) {
  return TOPICS.find((t) => t.topic === topic);
}

export function answerBySlug(topic: string, slug: string) {
  return topicBySlug(topic)?.answers.find((a) => a.slug === slug);
}

/** Every reviewed page, for the sitemap and /llms.txt. */
export function publishedPages(): LibraryPage[] {
  return TOPICS.flatMap((t) => [t, ...t.answers]).filter((p) => p.reviewed);
}

export const fmtDate = (d: string) =>
  new Date(`${d}T12:00:00Z`).toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric", timeZone: "UTC" });
