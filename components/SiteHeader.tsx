import Link from "next/link";
import { Logo } from "./Logo";
import { CartLink } from "./CartLink";

const LINKS = [
  { href: "/search", label: "Search" },
  { href: "/listings", label: "Michigan directory" },
  { href: "/events", label: "Events" },
  { href: "/ask", label: "Ask Sheetah" },
  { href: "/#membership", label: "Membership" },
  { href: "/library", label: "Library" },
  { href: "/blog", label: "Journal" },
];

export function SiteHeader({ current }: { current?: string }) {
  return (
    <header className="site-header">
      <nav aria-label="Main" className="wrap site-nav">
        <Logo />
        <div className="nav-links">
          {LINKS.map((l) => (
            <Link key={l.href} href={l.href} className="nl" aria-current={current === l.href ? "page" : undefined}>
              {l.label}
            </Link>
          ))}
        </div>
        <div className="row">
          <Link href="/partners" className="nl" style={{ color: "var(--berry)", fontWeight: 700, fontSize: 13 }}>
            For partners
          </Link>
          <CartLink />
          <Link href="/member" className="nl" style={{ fontSize: 13 }}>Sign in</Link>
          <Link href="/join" className="btn btn-p btn-sm">Join free</Link>
        </div>
      </nav>
    </header>
  );
}
