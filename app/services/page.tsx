import type { Metadata } from "next";
import Link from "next/link";
import { Close } from "~/components/close";
import { AREAS, areaHref } from "~/lib/services";

export const metadata: Metadata = {
  title: "Services",
  description: "Advice and guidance on IT service management, automation and strategy, with a specialism in joiners, movers, leavers and equipment returns.",
  alternates: { canonical: "/services/" },
};

/** The one-line headline of each area on the hub (the mock-up's words). */
const HEADLINES: Record<string, string> = {
  "itsm-consultancy": "Practical advice on processes, platform and service desk",
  "automation-and-productivity": "Automation that starts from the process, not the tool",
  "it-strategy-and-leadership": "Clear direction for IT, and someone to help carry it",
  "joiners-movers-leavers": "Joiners, movers, leavers and equipment returns",
};

/** How services are bought (DEC-390 item 8): three steps, no prices; whether the hour is free is not said yet. */
const HOW_IT_WORKS = [
  { title: "A free 30-minute consultation", text: "A remote call about the service or process you want to improve: how it runs today, and whether Ignova can help." },
  { title: "A one-hour detailed conversation", text: "A closer look at one specific problem or need, with the people who know it best." },
  { title: "A high-level proposal, tailored to you", text: "What we recommend, how we would help, and what it involves, written for your organisation." },
];

export default function Services() {
  return (
    <main id="main">
      <section className="wrap hero area aside">
        <div className="copy">
          <p className="eyebrow">Services</p>
          <h1>Advice and guidance on IT service management, automation and strategy</h1>
          <p className="lede">
            Three service areas and one specialism. Each page sets out the offerings as sections, with what we look at and how we help. We guide and advise; your team keeps ownership of the change.
          </p>
          <div className="actions">
            <Link className="btn primary" href="/book/" data-forward>
              Book a free consultation
            </Link>
          </div>
        </div>
        <div className="card in-short">
          <h2>In short</h2>
          <dl>
            <div>
              <dt>Areas</dt>
              <dd>ITSM · Automation · Strategy and leadership</dd>
            </div>
            <div>
              <dt>Specialism</dt>
              <dd>Joiners, movers, leavers, returns</dd>
            </div>
            <div>
              <dt>How</dt>
              <dd>Advice and guidance; your team owns the change</dd>
            </div>
            <div>
              <dt>Starts with</dt>
              <dd>A free, remote consultation</dd>
            </div>
          </dl>
        </div>
      </section>

      <section className="band grey" id="areas">
        <div className="wrap">
          <h2 className="visually-hidden">The service areas</h2>
          <div className="cards two">
            {AREAS.map((area) => (
              <Link className="card hub" href={areaHref(area)} key={area.slug}>
                <p className="n">{area.name.toUpperCase()}</p>
                <h3>{HEADLINES[area.slug]}</h3>
                <ul>
                  {area.offerings.map((o) => (
                    <li key={o.id}>{o.name}</li>
                  ))}
                </ul>
                <span className="link">See the page →</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="band" id="how-it-works">
        <div className="wrap">
          <div className="band-head">
            <p className="eyebrow">How it works</p>
            <h2>From a first conversation to a proposal</h2>
          </div>
          <ol className="steps" style={{ listStyle: "none", margin: 0, padding: 0 }}>
            {HOW_IT_WORKS.map((s) => (
              <li className="step" key={s.title}>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <Close title="Not sure where to start?" text="One process that everyone complains about is often the best place to start. The consultation is the place to work out which." writeToUs={false} />
    </main>
  );
}
