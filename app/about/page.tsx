import type { Metadata } from "next";
import Link from "next/link";
import { founder, isPlaceholder } from "~/lib/authors";

export const metadata: Metadata = {
  title: "About",
  description: "Ignova is an IT Service Management consultancy run from the United Kingdom, with a specialism in joiners, movers, leavers and equipment returns.",
  alternates: { canonical: "/about/" },
};

/**
 * About: what Ignova is, the Founder's profile and the approach. The profile (name, photograph, bio) comes from
 * content/authors/founder.md, which the Founder fills in the blog editor (DEC-390 item 3); until then, placeholders.
 */
export default function About() {
  const f = founder();
  return (
    <main id="main">
      <section className="wrap hero area aside">
        <div className="copy about-copy">
          <p className="eyebrow">About</p>
          <h1>About Ignova</h1>
          <p className="lede">
            Ignova is an independent IT Service Management (ITSM) consultancy. We help businesses find the inefficiencies in their IT services and processes, design better ways of working and make the
            improvements stick, with a particular focus on joiners, movers, leavers and equipment returns.
          </p>
          <h2>The founder</h2>
          <div className="card profile">
            <p className="name">
              {f.name} {f.role && <span>· {f.role}</span>}
            </p>
            {f.experience && <p className="muted">{f.experience}</p>}
            {f.bio && <p className="muted">{f.bio}</p>}
            {f.qualifications.length > 0 && (
              <>
                <h3 className="small" style={{ fontWeight: 700 }}>
                  Qualifications
                </h3>
                <ul className="ticks">
                  {f.qualifications.map((q) => (
                    <li key={q}>{q}</li>
                  ))}
                </ul>
              </>
            )}
          </div>
          <h2>The approach</h2>
          <div className="stack muted">
            <p>
              {"Good IT service management isn't about introducing more paperwork or complicated systems. It is about making sure the right things happen, at the right time, with the right people involved. We start with how the process runs today, from the people who run it, design the improvement with them, and give the team the understanding and confidence to own it."}
            </p>
            <p>
              {"We advise and guide. We don't push a particular platform or vendor: we work with the tools you already have where possible and help you make informed decisions when something different is needed."}
            </p>
          </div>
          <h2>How Ignova is run</h2>
          <p className="muted">
            Ignova is run from the United Kingdom. Consultations and engagements are delivered remotely, in UK working hours. The company&apos;s legal details are on{" "}
            <Link className="link" href="/company/">
              Company details
            </Link>
            .
          </p>
        </div>
        <div className="stack">
          {f.photo ? (
            // eslint-disable-next-line @next/next/no-img-element -- a static export serves the photograph as it is
            <img className="photo" src={f.photo} alt={f.photoAlt} width={480} height={600} />
          ) : (
            <div className="ph-photo">{isPlaceholder(f.name) ? "Placeholder: a photograph of the Founder" : "No photograph yet"}</div>
          )}
          <div className="card in-short">
            <h2>In short</h2>
            <dl>
              <div>
                <dt>What</dt>
                <dd>IT service management consultancy</dd>
              </div>
              <div>
                <dt>Specialism</dt>
                <dd>Joiners, movers, leavers, returns</dd>
              </div>
              <div>
                <dt>How</dt>
                <dd>Advice and guidance</dd>
              </div>
              <div>
                <dt>Delivered</dt>
                <dd>Remotely, from the United Kingdom</dd>
              </div>
            </dl>
            <Link className="btn primary" href="/book/" data-forward style={{ marginTop: "0.5rem" }}>
              Book a free consultation
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
