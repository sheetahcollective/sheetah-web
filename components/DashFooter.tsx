import Link from "next/link";
import { CareNote } from "./CareNote";

export function DashFooter({ who, links }: { who: string; links: { href: string; label: string }[] }) {
  return (
    <footer className="sand">
      <div className="wrap section-tight row between">
        <p className="small" style={{ margin: 0 }}>
          Signed in as {who} (sample)
          {links.map((l) => (
            <span key={l.href}> · <Link href={l.href}>{l.label}</Link></span>
          ))}
        </p>
        <p className="small" style={{ margin: 0 }}>© 2026 Sheetah Collective.</p>
      </div>
      <div className="wrap" style={{ paddingBottom: 24 }}>
        <CareNote tone="light" />
      </div>
    </footer>
  );
}
