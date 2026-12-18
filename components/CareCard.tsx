import { doctorFinder, LOW_COST_HELP, type CareTopic } from "@/lib/care";

// Mary, Dec 18: a soft card under the woo, pointing to real care. Her headline.
export function CareCard({ topic, place }: { topic: CareTopic; place?: string }) {
  const where = place?.trim() ? `near ${place.trim()}` : "near you";
  return (
    <aside className="card card-pad care-card" aria-labelledby={`care-${topic.id}`}>
      <p className="eb">Real care, too</p>
      <h2 id={`care-${topic.id}`} className="ct care-h">
        Crystals and a checkup. <em>Why not both?</em>
      </h2>
      <p className="small" style={{ margin: 0 }}>
        {topic.line} I&apos;m not a doctor, so I won&apos;t guess what&apos;s going on, and I don&apos;t need any health details from you.
      </p>
      <div className="row" style={{ gap: 12, flexWrap: "wrap", marginTop: 4 }}>
        <a className="btn btn-sm care-btn" href={doctorFinder(topic, place)} target="_blank" rel="noopener noreferrer">
          Find a {topic.who} {where}
        </a>
      </div>
      <p className="small" style={{ margin: 0, color: "var(--muted)" }}>
        No insurance? <a href={LOW_COST_HELP} target="_blank" rel="noopener noreferrer">findhelp.org</a> lists free and low-cost help by ZIP code.
      </p>
    </aside>
  );
}

/** The card for words that mean someone may be in danger. Shown instead of anything else. */
export function CrisisCard() {
  return (
    <div className="card card-pad stack" role="alert" style={{ color: "var(--ink)", gap: 8 }}>
      <p className="ct" style={{ fontSize: 22, margin: 0 }}>I&apos;m really glad you said something, babe.</p>
      <p style={{ margin: 0 }}>
        This is bigger than a match, and you deserve a real person right now. <strong>Call or text 988</strong> in the U.S. to reach the
        Suicide and Crisis Lifeline, any time. If you&apos;re in danger right now, call <strong>911</strong>.
      </p>
    </div>
  );
}
