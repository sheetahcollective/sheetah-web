import type { Metadata } from "next";
import Link from "next/link";
import { MemberHeader } from "@/components/MemberHeader";
import { DashFooter } from "@/components/DashFooter";
import { ProfileLearned } from "@/components/ProfileLearned";

export const metadata: Metadata = { title: "What I know about you", robots: { index: false, follow: false } };

export default function MemberProfile() {
  return (
    <>
      <MemberHeader current="/member/profile" />
      <main id="main" className="wrap section-tight">
        <p className="small"><Link href="/member">← Back to your dashboard</Link></p>
        <h1 className="h2">What I know <em>about you.</em></h1>
        <p className="lede" style={{ maxWidth: 680 }}>
          Everything your picks are based on is on this page. Remove anything you don&apos;t want counted, clear it all, or switch learning off.
        </p>
        <ProfileLearned />
      </main>
      <DashFooter who="Jess" links={[{ href: "/member", label: "Dashboard" }, { href: "/privacy", label: "Privacy" }]} />
    </>
  );
}
