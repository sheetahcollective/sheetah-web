import type { Metadata } from "next";
import Link from "next/link";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { SampleNotice } from "@/components/SampleNotice";
import { Tbd } from "@/components/Tbd";
import { Art, type Glyph } from "@/components/Art";
import { pageMeta } from "@/lib/seo";

export const metadata: Metadata = {
  ...pageMeta({ title: "Free this month, for members", description: "Make a free Sheetah account to see what shops near you are giving away this month.", path: "/free" }),
  robots: { index: false, follow: true },
};

// Blurred teaser cards. Invented, and hidden from screen readers.
const TEASE: { g: Glyph; tint: string; w: string }[] = [
  { g: "star", tint: "tint-1", w: "78%" },
  { g: "eye", tint: "tint-2", w: "62%" },
  { g: "sun", tint: "tint-3", w: "70%" },
];

const STEPS = [
  { n: "1", t: "Make your free account.", s: "First name and email. No card, no catch." },
  { n: "2", t: "Peek at this month's freebies.", s: "Little things shops near you set aside for new faces." },
  { n: "3", t: "Pick one and go say hi.", s: "Collected in person, from a real human." },
];

export default function FreeGatePage() {
  return (
    <>
      <SampleNotice>The freebies behind this page are samples I made up, and accounts can&apos;t be saved yet.</SampleNotice>
      <SiteHeader />
      <main id="main" className="wrap section-tight" style={{ maxWidth: 820 }}>
        <p className="eb">Free this month · members only</p>
        <h1 className="h2" style={{ marginTop: 12 }}>
          Ooh, babe. The good stuff is <em>for members.</em>
        </h1>
        <p className="lede">
          Shops near you are giving a little something away this month. Make a free Sheetah account and it&apos;s all yours to see. Takes a
          minute, costs nothing.
        </p>
        <p style={{ margin: "12px 0 0" }}>
          <Tbd k="giveaways">monthly free things</Tbd>
        </p>

        <div className="free-gate" style={{ marginTop: 28 }}>
          <ul className="free-tease" aria-hidden="true">
            {TEASE.map((t) => (
              <li key={t.g}>
                <Art g={t.g} tint={t.tint} className="thumb" />
                <span className="free-bar" style={{ width: t.w }} />
                <span className="free-bar short" />
              </li>
            ))}
          </ul>
          <div className="lime-card free-lock">
            <p className="eb">Hush hush</p>
            <p className="ct">Join free to unlock this month&apos;s freebies.</p>
            <div className="row" style={{ gap: 12, flexWrap: "wrap", marginTop: 8 }}>
              <Link href="/join?from=free" className="btn btn-p">Make my free account</Link>
              <Link href="/member/free" className="free-signin">Already a member? Sign in</Link>
            </div>
          </div>
        </div>

        <ol className="free-steps">
          {STEPS.map((s) => (
            <li key={s.n}>
              <span className="free-n" aria-hidden="true">{s.n}</span>
              <div>
                <p className="t">{s.t}</p>
                <p className="s">{s.s}</p>
              </div>
            </li>
          ))}
        </ol>

        <p className="small" style={{ marginTop: 24 }}>
          Run a shop and want to give something away? <Link href="/partners">Partners can add one here.</Link>
        </p>
      </main>
      <SiteFooter />
    </>
  );
}
