import Link from "next/link";
import { Logo } from "./Logo";

const LINKS = [
  { href: "/search", label: "Search" },
  { href: "/listings", label: "Michigan directory" },
  { href: "/ask", label: "Ask Sheetah" },
  { href: "/#membership", label: "Membership" },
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
          <Link href="/member" className="btn btn-s btn-sm">Sign in</Link>
        </div>
      </nav>
    </header>
  );
}
