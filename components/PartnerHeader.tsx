import Link from "next/link";
import Image from "next/image";
import { SampleNotice } from "./SampleNotice";
import { PARTNER } from "@/lib/sample/partner";
import { PhoneMenu } from "./PhoneMenu";

export function PartnerHeader({ current }: { current: string }) {
  const links = [
    { href: "/partner", label: "Dashboard" },
    { href: "/partner/profile", label: "Profile" },
    { href: "/partner/freebies", label: "Freebies" },
    { href: "/partner/account", label: "Plan and billing" },
  ];
  // Wide screens: the row of links. Phones and tablets: a Menu button.
  return (
    <>
      <SampleNotice>
        Preview of a partner&apos;s dashboard. Sign-in comes next; the business, numbers and freebies here are sample content.
      </SampleNotice>
      <header className="dark" style={{ borderBottom: "2px solid var(--gold)" }}>
        <nav aria-label="Partner" className="wrap site-nav">
          <Link href="/" className="brand" aria-label="Sheetah home">
            <Image src="/brand/eye.png" alt="" width={30} height={33} />
            <span style={{ fontFamily: "var(--serif)", fontSize: 22, fontStyle: "italic", color: "var(--cream)" }}>sheetah</span>
            <span className="eb" style={{ color: "var(--gold)" }}>Partners</span>
          </Link>
          <div className="nav-links only-wide">
            {links.map((l) => (
              <Link key={l.href} href={l.href} className="nl" style={{ color: current === l.href ? "var(--gold)" : "var(--cream)" }} aria-current={current === l.href ? "page" : undefined}>
                {l.label}
              </Link>
            ))}
          </div>
          <div className="row" style={{ gap: 12 }}>
          <span className="only-narrow"><PhoneMenu current={current} links={links} dark /></span>
          <span className="avatar" style={{ background: "var(--gold)" }} aria-label={`Signed in as ${PARTNER.business} (sample)`}>{PARTNER.initials}</span>
          </div>
        </nav>
      </header>
    </>
  );
}
