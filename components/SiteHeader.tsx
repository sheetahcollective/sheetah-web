import Link from "next/link";
import { Logo } from "./Logo";
import { CartLink } from "./CartLink";

const LINKS = [
  { href: "/search", label: "Search" },
  { href: "/collections", label: "Collections" },
  { href: "/events", label: "Events" },
  { href: "/listings", label: "Michigan directory" },
  { href: "/ask", label: "Ask Sheetah" },
  { href: "/library", label: "Library" },
  { href: "/blog", label: "Journal" },
];

// Wide screens: the full row of links. Phones and tablets: logo, a Menu
// button and a round "you" button, with the four tabs along the bottom.
export function SiteHeader({ current }: { current?: string }) {
  return (
    <header className="site-header">
      <nav aria-label="Main" className="wrap site-nav">
        <Logo />
        <div className="nav-links only-wide">
          {LINKS.map((l) => (
            <Link key={l.href} href={l.href} className="nl" aria-current={current === l.href ? "page" : undefined}>
              {l.label}
            </Link>
          ))}
        </div>
        <div className="row only-wide">
          <Link href="/partners" className="nl" style={{ color: "var(--berry)", fontWeight: 600, fontSize: 13 }}>
            For partners
          </Link>
          <CartLink />
          <Link href="/member" className="nl" style={{ fontSize: 13 }}>Sign in</Link>
          <Link href="/join" className="btn btn-p btn-sm">Join free</Link>
        </div>
        <div className="row only-narrow" style={{ gap: 10 }}>
          <details className="menu">
            <summary>Menu</summary>
            <div className="menu-panel">
              {LINKS.map((l) => (
                <Link key={l.href} href={l.href} aria-current={current === l.href ? "page" : undefined}>
                  {l.label}
                </Link>
              ))}
              <Link href="/cart">Cart</Link>
              <Link href="/partners">For partners</Link>
              <Link href="/member">Sign in</Link>
              <Link href="/join">Join free</Link>
            </div>
          </details>
          <Link href="/join" className="avatar sm" aria-label="Join free or sign in">
            <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true">
              <circle cx="12" cy="8.5" r="3.8" />
              <path d="M4.5 20c1.2-4 4-6 7.5-6s6.3 2 7.5 6" />
            </svg>
          </Link>
        </div>
      </nav>
    </header>
  );
}
