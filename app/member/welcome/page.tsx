import type { Metadata } from "next";
import Link from "next/link";
import { MemberHeader } from "@/components/MemberHeader";
import { DashFooter } from "@/components/DashFooter";
import { MEMBER } from "@/lib/sample/member";

// Signed-in and form pages stay out of search, even after launch.
export const metadata: Metadata = { title: "Welcome", robots: { index: false, follow: false } };

const STEPS = [
  { n: 1, title: "Search what's near you", line: "Sound baths, reiki, tarot and more. Heart the ones you like.", href: "/search" },
  { n: 2, title: "Find your Woobeing Warriors", line: "Practitioners you'll want on speed dial, all nearby.", href: "/listings" },
  { n: 3, title: "Ask me", line: "Tell me how you feel, and I'll match you with somebody, and tell you why.", href: "/ask" },
];

export default function Welcome() {
  return (
    <>
      <MemberHeader current="" />
      <main id="main" className="wrap section" style={{ maxWidth: 820 }}>
        <p className="eb">First time signed in</p>
        <h1 className="h2" style={{ marginTop: 12 }}>Welcome to Sheetah, {MEMBER.first}.</h1>
        <p className="lede">Three things to try. Each one earns you 10 points.</p>
        <ol className="stack" style={{ listStyle: "none", margin: "32px 0 0", padding: 0, gap: 16 }}>
          {STEPS.map((s) => (
            <li key={s.n}>
              <Link href={s.href} className="card card-pad row" style={{ textDecoration: "none", color: "var(--ink)", flexWrap: "nowrap", gap: 20 }}>
                <span className="avatar" style={{ background: "var(--plum)", color: "var(--cream)" }}>{s.n}</span>
                <span style={{ flex: 1 }}>
                  <strong className="ct" style={{ display: "block" }}>{s.title}</strong>
                  <span className="small">{s.line}</span>
                </span>
                <span aria-hidden="true" style={{ color: "var(--plum)", fontWeight: 700 }}>→</span>
              </Link>
            </li>
          ))}
        </ol>
        <p style={{ marginTop: 32 }}><Link href="/member">Skip for now</Link> <span className="small">You can do these later from your dashboard.</span></p>
      </main>
      <DashFooter who={MEMBER.first} links={[{ href: "/member", label: "Dashboard" }, { href: "/", label: "Sign out" }]} />
    </>
  );
}
