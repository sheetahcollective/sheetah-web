import fs from "node:fs";
import path from "node:path";
import { marked } from "marked";

// Blog posts live in content/blog as Markdown files, one per post. The file
// name is the address: content/blog/altar-building.md -> /blog/altar-building.
// Files starting with "_" are ignored.
//
// Two layouts work:
//
// 1. With a front-matter block at the top:
//      ---
//      title: Altar building for beginners
//      description: One or two sentences for search results (under 160 characters).
//      date: 2027-01-05
//      updated: 2027-01-12        (optional)
//      author: mary               (optional; an id from lib/authors.ts)
//      reviewedBy: an id from lib/authors.ts, once a consenting practitioner has checked it (optional)
//      keywords: altar building, sacred space   (optional)
//      draft: true                (optional; drafts are hidden on the live site)
//      ---
//
// 2. The Woo Woo layout: a "# Title" line, then "**Meta Description:** ..."
//    and "**Target Keywords:** ..." lines, then a "---" line.
//
// A section headed "## Frequently asked questions" (or anything with "FAQ")
// whose questions are "### Question" headings becomes FAQ structured data.

export type Faq = { q: string; a: string };
export type Post = {
  slug: string;
  title: string;
  description: string;
  date: string;
  updated?: string;
  author: string;
  reviewedBy?: string;
  keywords: string[];
  draft: boolean;
  html: string;
  faqs: Faq[];
  minutes: number;
};

const DIR = path.join(process.cwd(), "content", "blog");

function stripMd(s: string) {
  return s.replace(/\[([^\]]*)\]\([^)]*\)/g, "$1").replace(/[*_`>#]/g, "").replace(/\s+/g, " ").trim();
}

function parseFaqs(body: string): Faq[] {
  const lines = body.split("\n");
  const start = lines.findIndex((l) => /^##\s+.*(faq|frequently asked)/i.test(l));
  if (start === -1) return [];
  const faqs: Faq[] = [];
  let cur: Faq | null = null;
  for (const line of lines.slice(start + 1)) {
    if (/^##\s/.test(line)) break;
    const h = line.match(/^###\s+(.*)/);
    if (h) {
      if (cur) faqs.push(cur);
      cur = { q: stripMd(h[1]), a: "" };
    } else if (cur) {
      cur.a += `${line}\n`;
    }
  }
  if (cur) faqs.push(cur);
  return faqs.map((f) => ({ q: f.q, a: stripMd(f.a) })).filter((f) => f.q && f.a);
}

function parse(file: string): Post {
  const slug = file.replace(/\.md$/, "");
  const full = path.join(DIR, file);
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

  // The Woo Woo layout.
  const h1 = src.match(/^#\s+(.+)\n/);
  if (h1) {
    meta.title ??= stripMd(h1[1]);
    src = src.slice(h1[0].length);
  }
  const desc = src.match(/^\s*\*\*Meta Description:\*\*\s*(.+)\n/im);
  if (desc) {
    meta.description ??= stripMd(desc[1]);
    src = src.replace(desc[0], "\n");
  }
  const kw = src.match(/^\s*\*\*Target Keywords:\*\*\s*(.+)\n/im);
  if (kw) {
    meta.keywords ??= stripMd(kw[1]);
    src = src.replace(kw[0], "\n");
  }
  src = src.replace(/^\s*---\s*\n/, "");

  const text = stripMd(src);
  const words = text.split(" ").length;
  const date = meta.date || fs.statSync(full).mtime.toISOString().slice(0, 10);

  return {
    slug,
    title: meta.title || slug.replace(/-/g, " "),
    description: meta.description || `${text.slice(0, 155).replace(/\s\S*$/, "")}…`,
    date,
    updated: meta.updated || undefined,
    author: meta.author || "Sheetah",
    reviewedBy: meta.reviewedby || undefined,
    keywords: (meta.keywords || "").split(",").map((k) => k.trim()).filter(Boolean),
    draft: meta.draft === "true",
    html: marked.parse(src, { async: false }) as string,
    faqs: parseFaqs(src),
    minutes: Math.max(1, Math.round(words / 230)),
  };
}

function load(): Post[] {
  if (!fs.existsSync(DIR)) return [];
  const showDrafts = process.env.NODE_ENV !== "production";
  return fs
    .readdirSync(DIR)
    .filter((f) => f.endsWith(".md") && !f.startsWith("_"))
    .map(parse)
    .filter((p) => showDrafts || !p.draft)
    .sort((a, b) => b.date.localeCompare(a.date));
}

export const POSTS: Post[] = load();

export function postBySlug(slug: string) {
  return POSTS.find((p) => p.slug === slug);
}
