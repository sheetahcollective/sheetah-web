import type { Metadata } from "next";
import Link from "next/link";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { PreviewForm } from "@/components/PreviewForm";

export const metadata: Metadata = {
  title: "Join free",
  description: "Make a free Sheetah account. Save what you love, earn points, and get picks that get better over time.",
  robots: { index: false, follow: false },
};

const PERKS = [
  "Your saves, searches and cart on every device",
  "Picks and bundles that learn what you love, plus a wildcard now and then",
  "Points on every booking, and monthly freebies",
];

type Props = { searchParams: Promise<{ from?: string }> };

export default async function JoinPage({ searchParams }: Props) {
  const { from } = await searchParams;
  return (
    <>
      <SiteHeader />
      <main id="main" className="wrap section-tight">
        <div className="grid g2" style={{ alignItems: "start", gap: 48 }}>
          <div className="stack" style={{ gap: 16 }}>
            <p className="eb">Free, no card</p>
            <h1 className="h2" style={{ margin: 0 }}>Make Sheetah yours, gorgeous soul.</h1>
            {from === "free" && (
              <p className="lime-note">One quick account, then this month&apos;s freebies are yours to see.</p>
            )}
            <ul className="ls tick">
              {PERKS.map((p) => (
                <li key={p}>{p}</li>
              ))}
            </ul>
            <PreviewForm label="Join free" className="card card-pad stack" style={{ gap: 16 }} done="Thanks. Sign-up is a preview for now, so nothing was sent or saved.">
              <label className="field">
                <span>First name</span>
                <input className="input" name="first" autoComplete="given-name" required />
              </label>
              <label className="field">
                <span>Email</span>
                <input className="input" name="email" type="email" autoComplete="email" required />
              </label>
              <label className="check plain">
                <input type="checkbox" name="learn" defaultChecked />
                <span>
                  Let Sheetah learn from what I search, save, book and rate, so my picks get better. I can see and clear it, or switch it off, any
                  time.
                </span>
              </label>
              <button type="submit" className="btn btn-p">Join free</button>
              <p className="small" style={{ margin: 0 }}>
                Already a member? <Link href="/member">Sign in</Link>
              </p>
            </PreviewForm>
          </div>

          <section aria-labelledby="priv-h" className="card card-pad stack sand" style={{ gap: 12 }}>
            <h2 id="priv-h" className="ct" style={{ margin: 0 }}>What Sheetah learns, in plain words</h2>
            <p style={{ margin: 0 }}><strong>What it uses:</strong> what you search, save, book, buy and rate on Sheetah. That&apos;s it.</p>
            <p style={{ margin: 0 }}><strong>What for:</strong> to pick experiences, bundles and the odd wildcard you might like, and to ask how things went.</p>
            <p style={{ margin: 0 }}><strong>What it doesn&apos;t do:</strong> sell your profile, or show it to the businesses you book with.</p>
            <p style={{ margin: 0 }}>
              <strong>Your control:</strong> see everything it has learned on one page, remove any of it, clear it all, or switch learning off.
            </p>
            <p className="small" style={{ margin: 0 }}>
              Full details in the <Link href="/privacy">privacy policy</Link>. This wording is a draft to check before launch.
            </p>
          </section>
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
