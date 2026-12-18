import Link from "next/link";
import { CareNote } from "./CareNote";

export function SiteFooter() {
  return (
    <footer className="site-footer dark">
      <div className="wrap section-tight" style={{ paddingTop: 64 }}>
        <div className="foot-cols">
          <div>
            <p className="h3" style={{ maxWidth: 300 }}>I&apos;m the friend <em style={{ color: "var(--blush)" }}>who actually went to the shop.</em></p>
            <p className="small" style={{ marginTop: 16, maxWidth: 300, color: "rgba(250,248,242,.78)" }}>
              Who&apos;s behind Sheetah: two lifelong seekers, and one who&apos;s just getting started.
            </p>
          </div>
          <nav aria-label="Look around">
            <p className="eb">Look around</p>
            <ul>
              <li><Link href="/search">Search</Link></li>
              <li><Link href="/listings">Michigan directory</Link></li>
              <li><Link href="/collections">Collections</Link></li>
              <li><Link href="/events">Michigan events</Link></li>
              <li><Link href="/saved">Saved</Link></li>
              <li><Link href="/ask">Ask Sheetah</Link></li>
              <li><Link href="/library">Woobeing library</Link></li>
              <li><Link href="/glossary">Glossary</Link></li>
              <li><Link href="/blog">Journal</Link></li>
              <li><Link href="/member">Member dashboard</Link></li>
            </ul>
          </nav>
          <nav aria-label="Partners">
            <p className="eb">Partners</p>
            <ul>
              <li><Link href="/partners">Plans and how it works</Link></li>
              <li><Link href="/partners#apply">Apply to join</Link></li>
              <li><Link href="/listings">Claim your listing</Link></li>
              <li><Link href="/events/submit">Add your events</Link></li>
              <li><Link href="/partner">Partner dashboard</Link></li>
            </ul>
          </nav>
          <nav aria-label="Small print">
            <p className="eb">Small print</p>
            <ul>
              <li><Link href="/privacy">Privacy</Link></li>
              <li><Link href="/terms">Terms</Link></li>
              <li><Link href="/accessibility">Accessibility</Link></li>
            </ul>
          </nav>
        </div>
        <CareNote />
        <p className="small" style={{ marginTop: 12, color: "rgba(250,248,242,.7)" }}>© 2026 Sheetah Collective.</p>
      </div>
    </footer>
  );
}
