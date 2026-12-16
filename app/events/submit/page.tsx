import type { Metadata } from "next";
import Link from "next/link";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { PreviewForm } from "@/components/PreviewForm";
import { KEYWORDS } from "@/lib/keywords";
import { eventbriteOrganizerLink } from "@/lib/affiliate";

// Form pages stay out of search, even after launch.
export const metadata: Metadata = { title: "Add your events", robots: { index: false, follow: false } };

export default function SubmitEventsPage() {
  const eb = eventbriteOrganizerLink();
  return (
    <>
      <SiteHeader current="/events" />
      <main id="main" className="wrap section" style={{ maxWidth: 820 }}>
        <p className="eb">Free for Michigan organizers</p>
        <h1 className="h2" style={{ marginTop: 12 }}>Add your events to Sheetah.</h1>
        <p className="lede">
          Send one event, or give us your calendar or Eventbrite page once and we&apos;ll pick up new events every morning. Listing events is free.
          Featured and sponsored spots are paid and always labeled.
        </p>

        <PreviewForm
          label="Add your events"
          className="card card-pad stack"
          style={{ gap: 16, marginTop: 32 }}
          done="Thanks. This form is a preview for now, so nothing was sent or saved."
        >
          <fieldset className="stack" style={{ gap: 12, border: 0, padding: 0, margin: 0 }}>
            <legend className="ct" style={{ marginBottom: 8 }}>About you</legend>
            <label className="field"><span>Business or organizer name</span><input className="input" name="organizer" required /></label>
            <label className="field"><span>Your name</span><input className="input" name="name" required autoComplete="name" /></label>
            <label className="field"><span>Your role</span><input className="input" name="role" placeholder="Owner, practitioner, event lead…" required /></label>
            <label className="field"><span>Email</span><input className="input" type="email" name="email" required autoComplete="email" /></label>
            <label className="field"><span>Your website</span><input className="input" type="url" name="website" placeholder="https://" /></label>
            <label className="field"><span>Michigan city</span><input className="input" name="city" required /></label>
          </fieldset>

          <fieldset className="stack" style={{ gap: 12, border: 0, padding: 0, margin: "8px 0 0" }}>
            <legend className="ct" style={{ marginBottom: 8 }}>How should we get your events?</legend>
            <label className="field">
              <span>Calendar link (Google Calendar, Apple, Outlook, Square, Wix or WordPress)</span>
              <input className="input" type="url" name="calendarUrl" placeholder="The calendar's public iCal address, ending in .ics" />
            </label>
            <p className="form-note" style={{ marginTop: -4 }}>
              In Google Calendar: Settings → your calendar → Integrate calendar → “Public address in iCal format”.
            </p>
            <label className="field">
              <span>Eventbrite organizer page</span>
              <input className="input" type="url" name="eventbriteUrl" placeholder="https://www.eventbrite.com/o/…" />
            </label>
            <details>
              <summary className="small" style={{ cursor: "pointer", fontWeight: 600 }}>Or send one event by hand</summary>
              <div className="stack" style={{ gap: 12, marginTop: 12 }}>
                <label className="field"><span>Event name</span><input className="input" name="title" /></label>
                <div className="grid g2" style={{ gap: 12 }}>
                  <label className="field"><span>Date</span><input className="input" type="date" name="date" /></label>
                  <label className="field"><span>End date (if more than one day)</span><input className="input" type="date" name="endDate" /></label>
                  <label className="field"><span>Starts</span><input className="input" type="time" name="startTime" /></label>
                  <label className="field"><span>Ends</span><input className="input" type="time" name="endTime" /></label>
                </div>
                <label className="field"><span>Place (name and street address, or “Online”)</span><input className="input" name="place" /></label>
                <label className="field">
                  <span>What kind of event is it?</span>
                  <select className="input" name="keyword" defaultValue="">
                    <option value="" disabled>Choose one</option>
                    {KEYWORDS.map((k) => (
                      <option key={k.slug} value={k.slug}>{k.label}</option>
                    ))}
                  </select>
                </label>
                <label className="field"><span>Price (leave empty if free)</span><input className="input" name="price" inputMode="decimal" placeholder="$" /></label>
                <label className="field"><span>Link to the event page or tickets</span><input className="input" type="url" name="url" placeholder="https://" /></label>
                <label className="field"><span>A short description, in your words</span><textarea className="input" name="description" maxLength={600} /></label>
              </div>
            </details>
          </fieldset>

          <fieldset className="stack" style={{ gap: 10, border: 0, padding: 0, margin: "8px 0 0" }}>
            <legend className="ct" style={{ marginBottom: 8 }}>Your OK</legend>
            <label className="row" style={{ alignItems: "start", gap: 10, flexWrap: "nowrap" }}>
              <input type="checkbox" name="runsEvents" required style={{ marginTop: 4 }} />
              <span className="small" style={{ color: "var(--ink)" }}>I run these events, or I&apos;m allowed to share them for the business that does.</span>
            </label>
            <label className="row" style={{ alignItems: "start", gap: 10, flexWrap: "nowrap" }}>
              <input type="checkbox" name="consent" required style={{ marginTop: 4 }} />
              <span className="small" style={{ color: "var(--ink)" }}>
                Sheetah may show my public events (name, date, place, price, my description and a link to my page) on its website and app, check
                the calendar or Eventbrite page above once a day for new and changed events, and keep past events in its public archive. I can
                stop this any time by asking, and Sheetah stops checking within a day and takes my past events down if I ask.
              </span>
            </label>
          </fieldset>

          <button type="submit" className="btn btn-p" style={{ alignSelf: "start" }}>Send my events</button>
          <p className="form-note" style={{ margin: 0 }}>Preview: this form doesn&apos;t send anything yet.</p>
        </PreviewForm>

        <section className="card card-pad stack" style={{ marginTop: 32 }} aria-labelledby="what-h">
          <h2 id="what-h" className="ct">What gets listed</h2>
          <ul className="small" style={{ margin: 0, paddingLeft: 18, lineHeight: 1.8 }}>
            <li>Woobeing events in Michigan, in person or online: sound, energy work, readings, circles and ceremony, breath, meditation and yoga, herbs, fairs and shops.</li>
            <li>Clinical or medical events aren&apos;t listed.</li>
            <li>We show your own description as yours. If it says something cures or treats a condition, we leave the description off and list the event without it.</li>
            <li>Every event links to your page, so people book with you.</li>
          </ul>
        </section>

        <p className="small" style={{ marginTop: 24 }}>
          No ticket page yet? You can <a href={eb.href} rel={eb.isAffiliate ? "sponsored noopener" : "noopener"} target="_blank">sell tickets with Eventbrite</a>
          {eb.isAffiliate ? " (Sheetah may earn a referral fee if you sign up)" : ""}, then send us your Eventbrite page.
        </p>
        <p className="small" style={{ marginTop: 12 }}><Link href="/events">← Michigan events</Link></p>
      </main>
      <SiteFooter />
    </>
  );
}
