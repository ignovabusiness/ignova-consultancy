import type { Metadata } from "next";
import Link from "next/link";
import { HELLO_EMAIL, PRIVACY_EMAIL } from "~/lib/site";

export const metadata: Metadata = {
  title: "Contact",
  description: "Talk to Ignova: book a free, remote consultation, or email hello@ignova.co.uk.",
  alternates: { canonical: "/contact/" },
};

/** Contact: the consultation first, then the email addresses (DEC-390 item 5). No form (DEC-207). */
export default function Contact() {
  return (
    <main id="main">
      <section className="wrap hero area aside">
        <div className="copy">
          <p className="eyebrow">Contact</p>
          <h1>Talk to Ignova</h1>
          <p className="lede">To contact an ITSM consultant, the quickest way is a free consultation: a remote call at a time you choose. Or write to us and we reply by email.</p>
          <div className="actions">
            <Link className="btn primary" href="/book/" data-forward>
              Book a free consultation
            </Link>
          </div>
          <p className="small muted">
            {"The company's registered name, number and address are on "}
            <Link className="link" href="/company/">
              Company details
            </Link>
            .
          </p>
        </div>
        <div className="card stack">
          <h2 className="h3-size">Write to us</h2>
          <p className="muted">
            Email{" "}
            <a className="link" href={`mailto:${HELLO_EMAIL}`}>
              {HELLO_EMAIL}
            </a>
            .
          </p>
          <h3 className="small" style={{ fontWeight: 600 }}>
            What to include
          </h3>
          <ul className="ticks">
            <li>Your organisation and roughly how many people it employs</li>
            <li>Which service or process you are asking about</li>
            <li>Whether you would like a call: we send a booking link</li>
          </ul>
          <p className="small muted">
            Questions about your data go to{" "}
            <a className="link" href={`mailto:${PRIVACY_EMAIL}`}>
              {PRIVACY_EMAIL}
            </a>
            .
          </p>
        </div>
      </section>
    </main>
  );
}
