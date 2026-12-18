"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";

export type MenuLink = { href: string; label: string };

/** The phone and tablet menu: one "Menu" button that opens the page's links.
 *  Closes when you pick a link, tap outside it, or press Escape. */
export function PhoneMenu({ links, current, dark }: { links: MenuLink[]; current?: string; dark?: boolean }) {
  const ref = useRef<HTMLDetailsElement>(null);
  const pathname = usePathname();

  useEffect(() => {
    if (ref.current) ref.current.open = false;
  }, [pathname]);

  useEffect(() => {
    const close = (e: Event) => {
      const d = ref.current;
      if (!d || !d.open) return;
      if (e instanceof KeyboardEvent) {
        if (e.key !== "Escape") return;
        d.open = false;
        d.querySelector("summary")?.focus();
        return;
      }
      if (!d.contains(e.target as Node)) d.open = false;
    };
    document.addEventListener("click", close);
    document.addEventListener("keydown", close);
    return () => {
      document.removeEventListener("click", close);
      document.removeEventListener("keydown", close);
    };
  }, []);

  return (
    <details ref={ref} className={dark ? "menu menu-dark" : "menu"}>
      <summary>
        <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true">
          <path d="M4 7h16M4 12h16M4 17h16" />
        </svg>
        Menu
      </summary>
      <div className="menu-panel">
        {links.map((l) => (
          <Link
            key={l.href + l.label}
            href={l.href}
            aria-current={current === l.href ? "page" : undefined}
            onClick={() => { if (ref.current) ref.current.open = false; }}
          >
            {l.label}
          </Link>
        ))}
      </div>
    </details>
  );
}
