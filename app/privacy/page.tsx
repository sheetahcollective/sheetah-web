import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta({
  title: "Privacy",
  description: "How Sheetah collects, uses and protects your information.",
  path: "/privacy",
});
import { LegalPage } from "@/components/LegalPage";

export default function Page() {
  return (
    <LegalPage
      eyebrow="One page, plain"
      title="What I know,"
      em="and what I don’t."
      lede={<>How Sheetah collects, uses and protects your information. The full policy will be published here before launch.</>}
      rows={["What I keep", "What partners see", "What I never keep", "Getting it back", "Getting rid of it"]}
    >
      <section className="card card-pad" style={{ marginTop: 24 }} aria-labelledby="loc-h">
        <h2 id="loc-h" className="ct" style={{ margin: 0 }}>Where you are</h2>
        <p className="small" style={{ margin: "8px 0 0" }}>How the site works today, in plain words:</p>
        <ul className="small" style={{ margin: "8px 0 0", paddingLeft: 18 }}>
          <li>I make a rough guess at your city and state from your internet connection, so matches start near you. I don&apos;t ask your browser for your exact location.</li>
          <li>The guess is sent back to your browser and kept there until you close the tab. Sheetah&apos;s own code doesn&apos;t save it anywhere.</li>
          <li>If you change it, the city or ZIP you type is kept in your browser on that device, so you don&apos;t have to type it again. Clear your browser&apos;s site data to remove it.</li>
          <li>When I look for picks on the web, the practice and your city or ZIP are sent to the search service, never your name or email.</li>
        </ul>
        <h2 className="ct" style={{ margin: "20px 0 0" }}>Forms you send</h2>
        <ul className="small" style={{ margin: "8px 0 0", paddingLeft: 18 }}>
          <li>&ldquo;Bring Sheetah to your city&rdquo; keeps your city or ZIP and your email, only to tell you when Sheetah reaches you.</li>
          <li>&ldquo;Add your events&rdquo; keeps what you type in the form and which version of the OK you ticked.</li>
          <li>Both are stored with our database company, Supabase. Only Sheetah&apos;s team can see them. Ask and I&apos;ll delete yours.</li>
        </ul>
        <p className="small" style={{ margin: "8px 0 0" }}>
          <span className="tbd">[what our hosting company&apos;s request logs keep, and for how long, to confirm with a lawyer]</span>
        </p>
      </section>
    </LegalPage>
  );
}
