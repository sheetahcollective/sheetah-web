import type { Metadata } from "next";
import Link from "next/link";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { SampleNotice } from "@/components/SampleNotice";
import { Tbd } from "@/components/Tbd";
import { Art, type Glyph } from "@/components/Art";
import { pageMeta } from "@/lib/seo";

export const metadata: Metadata = {
  ...pageMeta({ title: "Your freebies this month", description: "Things Michigan shops are giving away this month, for members.", path: "/member/free" }),
  robots: { index: false, follow: false },
};

// Invented shops and offers, for the preview only.
const OFFERS: { title: string; from: string; left: string; gone?: boolean; g: Glyph; tint: string }[] = [
  { title: "A tarot pull with your coffee", from: "Morning Star Tarot · 2 mi", left: "8 left", g: "star", tint: "tint-1" },
  { title: "Tumbled rose quartz", from: "Fern & Flint · 9 mi", left: "12 left", g: "eye", tint: "tint-2" },
  { title: "A cup of ceremonial cacao", from: "The Velvet Hour · 5 mi", left: "5 left", g: "sun", tint: "tint-3" },
  { title: "Lavender sleep sachet", from: "Copper Kettle Herbs · 5 mi", left: "Gone", gone: true, g: "leaf", tint: "tint-1" },
  { title: "Ten minutes in the sound room", from: "Slow Tide Sound Room · 6 mi", left: "3 left", g: "wave", tint: "tint-2" },
];

export default function MemberFreePage() {
  return (
    <>
      <SampleNotice>These offers, shops and the code below are samples I made up. Nothing here can be claimed yet.</SampleNotice>
      <SiteHeader />
      <main id="main" className="wrap section-tight" style={{ maxWidth: 820 }}>
        <p className="eb">Members · free this month · by the 31st</p>
        <h1 className="h2" style={{ marginTop: 12 }}>
          Five free <em>things.</em>
        </h1>
        <p className="lede">
          Shops near you put these aside for people who&apos;ve never been in. One each, collected in person, from a real human.
        </p>
        <p style={{ margin: "16px 0 0" }}>
          <Tbd k="giveaways">monthly free things and claim codes</Tbd>
        </p>

        <div className="lime-card" style={{ marginTop: 32 }} aria-label="A sample claimed offer">
          <p className="eb">Claimed · sample</p>
          <p className="ct">A tarot pull with your coffee</p>
          <p style={{ margin: 0, fontSize: 14 }}>Morning Star Tarot · 2 mi · by Dec 31</p>
          <div style={{ marginTop: 12, padding: "14px 16px", background: "rgba(255,255,255,.55)", borderRadius: 12 }}>
            <p className="eb">Show this at the counter</p>
            <p style={{ margin: "4px 0 0", fontFamily: "var(--serif)", fontWeight: 700, fontSize: 30, letterSpacing: ".08em" }}>SH·0000</p>
          </div>
          <p style={{ margin: "8px 0 0", fontSize: 14 }}>Say hello while you&apos;re there. They chose this one themselves.</p>
        </div>

        <ul className="rows" style={{ marginTop: 32 }}>
          {OFFERS.map((o) => (
            <li key={o.title}>
              <div className="row-item">
                <Art g={o.g} tint={o.tint} className="thumb" hints={[o.title]} />
                <div style={{ minWidth: 0 }}>
                  <p className="t" style={o.gone ? { color: "var(--muted)" } : undefined}>{o.title}</p>
                  <p className="s">{o.from} · {o.left}</p>
                </div>
                {o.gone ? (
                  <span className="small" style={{ fontWeight: 600 }}>Gone</span>
                ) : (
                  <button type="button" className="btn btn-sm btn-s" aria-disabled="true" title="Preview: claiming isn't switched on">
                    Claim
                  </button>
                )}
              </div>
            </li>
          ))}
        </ul>
        <p className="small" style={{ marginTop: 16 }}>
          <Link href="/member">Back to your Sheetah</Link>
        </p>
        <p className="small" style={{ marginTop: 8 }}>
          Preview: claiming switches on with sign-in. Want to give something away? <Link href="/partners">Partners can add one here.</Link>
        </p>
      </main>
      <SiteFooter />
    </>
  );
}
