import Link from "next/link";
import { Logo } from "./Logo";
import { SampleNotice } from "./SampleNotice";
import { CartLink } from "./CartLink";
import { PhoneMenu } from "./PhoneMenu";
import { MEMBER } from "@/lib/sample/member";

export function MemberHeader({ current }: { current: string }) {
  const links = [
    { href: "/member", label: "Your dashboard" },
    { href: "/member/account", label: "Account and points" },
    { href: "/member/profile", label: "What I know about you" },
    { href: "/search", label: "Search" },
    { href: "/ask", label: "Ask Sheetah" },
  ];
  // Wide screens: the row of links. Phones and tablets: a Menu button.
  return (
    <>
      <SampleNotice>
        Preview of a member&apos;s dashboard. Sign-in comes next; the member, points, partners and freebies here are sample content.
      </SampleNotice>
      <header className="site-header">
        <nav aria-label="Member" className="wrap site-nav">
          <Logo />
          <div className="nav-links only-wide">
            {links.map((l) => (
              <Link key={l.href} href={l.href} className="nl" aria-current={current === l.href ? "page" : undefined}>{l.label}</Link>
            ))}
          </div>
          <div className="row" style={{ gap: 16 }}>
          <span className="only-wide"><CartLink /></span>
          <span className="only-narrow"><PhoneMenu current={current} links={[...links, { href: "/cart", label: "Cart" }]} /></span>
          <span className="avatar" aria-label={`Signed in as ${MEMBER.first} (sample)`}>{MEMBER.initials}</span>
          </div>
        </nav>
      </header>
    </>
  );
}
