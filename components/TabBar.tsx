"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

// The app designs' four tabs, on phones only: Ask, Explore, Saved, You.
const TABS = [
  { href: "/ask", label: "Ask", match: (p: string) => p.startsWith("/ask"), icon: <path d="M4 5h16v11H9l-5 4Z" /> },
  { href: "/", label: "Explore", match: (p: string) => p === "/" || p.startsWith("/collections") || p.startsWith("/events") || p.startsWith("/search") || p.startsWith("/listings"), icon: <><circle cx="12" cy="12" r="8.5" /><path d="m15.5 8.5-2 5-5 2 2-5Z" /></> },
  { href: "/saved", label: "Saved", match: (p: string) => p.startsWith("/saved"), icon: <path d="M12 20s-7.5-4.4-7.5-10A4.3 4.3 0 0 1 12 7.6 4.3 4.3 0 0 1 19.5 10c0 5.6-7.5 10-7.5 10Z" /> },
  { href: "/member", label: "You", match: (p: string) => p.startsWith("/member") || p.startsWith("/join"), icon: <><circle cx="12" cy="8.5" r="3.8" /><path d="M4.5 20c1.2-4 4-6 7.5-6s6.3 2 7.5 6" /></> },
];

export function TabBar() {
  const path = usePathname() || "/";
  // Partner screens have their own navigation.
  if (path.startsWith("/partner")) return null;
  return (
    <nav className="tabbar" aria-label="Quick tabs">
      {TABS.map((t) => (
        <Link key={t.href} href={t.href} aria-current={t.match(path) ? "page" : undefined}>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" strokeLinecap="round" aria-hidden="true">
            {t.icon}
          </svg>
          {t.label}
        </Link>
      ))}
    </nav>
  );
}
