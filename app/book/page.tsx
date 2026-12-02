import type { Metadata } from "next";
import Link from "next/link";
import { BOOKING_URL, HELLO_EMAIL } from "~/lib/site";

export const metadata: Metadata = {
  title: "Book a free consultation",
  description: "A free, remote 30-minute call about one of your IT services or processes: how it runs today, where it breaks, and whether Ignova can help.",
  alternates: { canonical: "/book/" },
};

/**
 * Book: the free consultation, booked on Microsoft Bookings by a link (DEC-388; never embedded, so this site sets no
 * cookies for it). Until the Founder's Bookings page exists (NEXT_PUBLIC_BOOKING_URL), the card says to email instead.
 */
export default function Book() {
  return (
    <main id="main">
      <section className="wrap hero area aside">
        <div className="copy">
          <p className="eyebrow">Book a free consultation</p>
          <h1>A free, remote call about one of your services or processes</h1>
          <p className="lede">
            Thirty minutes about a service or process you want to improve: how it runs today, where it breaks, and whether Ignova can help. It costs nothing and commits you to nothing.
          </p>
          <div className="cards">
            <div className="card">
              <h2 className="h3-size">What the call covers</h2>
              <ul>
                <li>
                  How the service or process runs in your organisation today: a joiner, mover or leaver process, equipment returns, request fulfilment, incident, problem or change, or the
                  service desk itself
                </li>
                <li>Where the time goes, and where the records stop</li>
                <li>Whether Ignova can help, and what the next step would be</li>
              </ul>
            </div>
            <div className="card">
              <h2 className="h3-size">The practical details</h2>
              <ul>
                <li>
                  <b>Length:</b> 30 minutes
                </li>
                <li>
                  <b>Where:</b> remote, by video call; a phone call if you prefer
                </li>
                <li>
                  <b>Who:</b> you and whoever runs the process with you; no preparation needed
                </li>
              </ul>
            </div>
            <div className="card">
              <h2 className="h3-size">What happens after you book</h2>
              <ul>
                <li>A confirmation email with the call link and a calendar invitation, from Microsoft Bookings</li>
                <li>After the call, a short written summary of what we discussed</li>
                <li>A proposal only if you ask for one. No follow-up calls unless you want them</li>
              </ul>
            </div>
          </div>
        </div>
        <div className="stack">
          <div className="card stack">
            <h2 className="h3-size">Choose a time</h2>
            {BOOKING_URL ? (
              <>
                <p className="muted small">{"The calendar opens on Microsoft Bookings, in a new tab. Ignova's website sets no cookies for this."}</p>
                <a className="btn primary" href={BOOKING_URL} target="_blank" rel="noreferrer" data-forward>
                  Choose a time on Microsoft Bookings
                </a>
              </>
            ) : (
              <p className="muted small">
                Online booking opens soon. Until then, email{" "}
                <a className="link" href={`mailto:${HELLO_EMAIL}`}>
                  {HELLO_EMAIL}
                </a>{" "}
                and we will send you a time.
              </p>
            )}
            <p className="small muted">
              Prefer to write first?{" "}
              <Link className="link" href="/contact/">
                Email us
              </Link>
              .
            </p>
          </div>
          <p className="small muted">
            {"Your name, work email and the time you choose are held by Microsoft Bookings, in Ignova's own Microsoft 365, and used to run the call. The "}
            <Link className="link" href="/privacy/">
              privacy notice
            </Link>{" "}
            says so in its own section.
          </p>
        </div>
      </section>
    </main>
  );
}
