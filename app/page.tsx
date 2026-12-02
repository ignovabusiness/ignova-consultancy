import type { Metadata } from "next";
import { seoMetadata } from "~/lib/seo";
import Link from "next/link";

// The search engine title and description: lib/seo.ts (DEC-392 item 7).
export const metadata: Metadata = seoMetadata("/");

/**
 * Home, as the Founder approved it (round 5, option (b) hero; the Founder's own copy, with the Founder's contractions
 * kept, DEC-386). One filled button per view.
 */
export default function Home() {
  return (
    <main id="main">
      <section className="wrap hero home">
        <div className="copy">
          <p className="eyebrow">Ignova IT Service Management Consultancy</p>
          <h1>
            <span className="line">Too much time managing processes.</span> <span className="line">Not enough time improving services.</span>
          </h1>
          <p className="lede">
            Ignova helps businesses find the inefficiencies in their IT services and processes, design better ways of working and make the improvements stick. From onboarding and
            equipment returns to service management strategy and automation, we work with the tools you already have, or help you choose the right ones.
          </p>
          <div className="actions">
            <Link className="btn primary" href="/book/" data-forward>
              Book a free consultation
            </Link>
            <Link className="btn secondary" href="/services/">
              Explore our services
            </Link>
          </div>
          <p className="note">A free, remote 30-minute consultation. No obligation, no hard sell. Remote consultations throughout the United Kingdom.</p>
        </div>
        <div className="visual">
          {/* Decorative: sticky notes, an email and a spreadsheet flowing into one clean workflow (DEC-390 item 7). */}
          {/* eslint-disable-next-line @next/next/no-img-element -- a static export serves the picture as it is */}
          <img src="/images/hero-illustration.svg" alt="" width={560} height={500} fetchPriority="high" />
        </div>
      </section>

      <section className="band grey" id="what">
        <div className="wrap">
          <div className="band-head">
            <p className="eyebrow">What we do</p>
            <h2>Better processes. Better control. Less administration.</h2>
            <p className="lede">
              {"Good IT service management isn't about introducing more paperwork or complicated systems. It is about making sure the right things happen, at the right time, with the right people involved."}
            </p>
            <p className="lede">We help businesses understand how their IT services operate, identify opportunities for improvement and develop practical strategies to make things work better.</p>
          </div>
          <div className="cards three">
            <div className="card">
              <p className="n">DESIGN</p>
              <h3>IT strategy and service design</h3>
              <p className="muted">
                Understand how your services operate today and identify where they can work better. We design practical processes, service models, governance and responsibilities aligned
                with ITIL best practice.
              </p>
            </div>
            <div className="card">
              <p className="n">SERVICE MANAGEMENT</p>
              <h3>Platforms, service desk and operations</h3>
              <p className="muted">
                Get more from your existing service management tools or make informed decisions about new platforms. We provide independent advice on platform selection, service desk
                models, operational structures, reporting and service improvement.
              </p>
            </div>
            <div className="card">
              <p className="n">AUTOMATION</p>
              <h3>Process improvement and automation</h3>
              <p className="muted">
                Identify repetitive manual activities and opportunities to automate. From request fulfilment and employee lifecycle management to equipment returns and incident, problem
                and change management, we help design efficient processes and define how technology can support them.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="band" id="focus">
        <div className="wrap">
          <div className="band-head">
            <p className="eyebrow">Where we focus</p>
            <h2>Joiners, movers, leavers and equipment returns</h2>
            <p className="lede">Employee lifecycle management creates a surprising amount of work for IT teams.</p>
            <p className="lede">
              Accounts need creating. Equipment needs preparing. Access needs changing. Assets need tracking. And when someone leaves, everything needs to be recovered, removed and
              recorded.
            </p>
            <p className="lede">Too often, these activities rely on emails, spreadsheets, reminders and people chasing other people.</p>
            <p className="lede">
              Ignova helps businesses understand, improve and redesign these processes, creating a consistent and accountable approach from the first day of employment to the return of
              the last piece of equipment.
            </p>
          </div>
          <div className="focus">
            <div className="card">
              <p className="n">JOINERS</p>
              <h3>Ready from day one</h3>
              <p className="muted">Accounts, equipment and access coordinated through one structured process. Clear responsibilities, fewer delays and no missed steps.</p>
            </div>
            <div className="card">
              <p className="n">MOVERS</p>
              <h3>Every change accounted for</h3>
              <p className="muted">Role, team and access changes coordinated across the business, ensuring permissions are updated and no longer required access is removed.</p>
            </div>
            <div className="card">
              <p className="n">LEAVERS</p>
              <h3>Securely closed out</h3>
              <p className="muted">Access removal, outstanding responsibilities and equipment recovery properly coordinated, with a clear record of what was done, by whom and when.</p>
            </div>
            <div className="card">
              <p className="n">RETURNS</p>
              <h3>Nothing left behind</h3>
              <p className="muted">Equipment tracked, return requests triggered and outstanding assets followed up until everything is accounted for.</p>
            </div>
          </div>
          <p className="strap">Fewer manual hand-offs. Fewer missed tasks. Better visibility. More control.</p>
        </div>
      </section>

      <section className="band grey" id="how">
        <div className="wrap">
          <div className="band-head">
            <p className="eyebrow">How an engagement works</p>
            <h2>From understanding your challenges to making change happen.</h2>
            <p className="lede">
              {"Successful improvement isn't just about better processes and technology. It is about understanding the people involved, bringing them along on the journey and making sure everyone understands the benefits of doing things differently."}
            </p>
            <p className="lede">Our four-stage approach combines practical IT service management expertise with a focus on people, processes and business outcomes.</p>
          </div>
          <div className="steps four">
            <div className="step">
              <p className="n">DISCOVER</p>
              <h3>Understand your business and its challenges</h3>
              <p>We start by talking to the people involved and understanding how your IT services and processes operate today.</p>
              <p>{"What's working? What's causing frustration? Where are the bottlenecks and opportunities for improvement?"}</p>
              <p>Through discussion and assessment, we build an understanding of your current situation, business priorities and what you want to achieve.</p>
            </div>
            <div className="step">
              <p className="n">DESIGN</p>
              <h3>Create a better way of working</h3>
              <p>We assess existing processes and design practical improvements aligned with ITIL best practice.</p>
              <p>This may include new workflows, service models, governance, roles and responsibilities, platform recommendations and opportunities for automation.</p>
              <p>The focus is on creating processes that work for the business and the people who use them.</p>
            </div>
            <div className="step">
              <p className="n">ADVISE</p>
              <h3>Turn recommendations into a clear plan</h3>
              <p>We provide independent, practical advice on how to move forward, explaining what needs to change, why it matters and how best to approach it.</p>
              <p>This can include prioritised recommendations, technology and platform selection, implementation roadmaps, timescales, costs and business cases to support investment decisions.</p>
            </div>
            <div className="step">
              <p className="n">EMPOWER</p>
              <h3>Bring people on board and make change meaningful</h3>
              <p>Successful change needs people to understand it, support it and embrace it.</p>
              <p>We help communicate and showcase proposed improvements, engage stakeholders and demonstrate how new processes will work and the benefits they bring.</p>
              <p>
                Through knowledge sharing, guidance and practical recommendations, we help your teams build the confidence and understanding to take ownership of the changes and make them
                part of everyday operations.
              </p>
            </div>
          </div>
          <p className="strap">Technology enables change. People make it happen.</p>
        </div>
      </section>

      <section className="band" id="why">
        <div className="wrap">
          <div className="band-head">
            <p className="eyebrow">Why Ignova</p>
            <h2>Practical expertise. Straightforward advice. Meaningful improvements.</h2>
            <p className="lede">{"You don't need another consultancy delivering complicated recommendations that never make it into everyday operations."}</p>
            <p className="lede">You need someone who understands how IT services actually work, knows how to make them better and can help bring your people along on the journey.</p>
          </div>
          <div className="cards three">
            <div className="card">
              <p className="n">INDEPENDENT ADVICE</p>
              <h3>Your business. Your tools. Your decisions.</h3>
              <p className="muted">
                {"We don't push a particular platform or vendor. We work with the tools you already have where possible and help you make informed decisions when something different is needed."}
              </p>
            </div>
            <div className="card">
              <p className="n">PEOPLE-FOCUSED</p>
              <h3>Technology and processes are only part of the answer.</h3>
              <p className="muted">
                We recognise that successful change depends on people. We help engage stakeholders, communicate improvements and give teams the understanding and confidence to embrace new
                ways of working.
              </p>
            </div>
            <div className="card">
              <p className="n">LESS ADMINISTRATION, MORE CONTROL</p>
              <p className="muted">
                We measure success by the improvements businesses achieve: less manual effort, fewer missed activities, better visibility and processes that people can rely on.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="band dark">
        <div className="wrap close">
          <h2>What could your business do with fewer manual processes?</h2>
          <p className="lede">You probably already know which processes take too much time, rely on too many people or never seem to run quite as smoothly as they should.</p>
          <p className="lede strong">{"Let's talk about making them better."}</p>
          <p className="lede">
            A free, remote 30-minute consultation. No obligation. No complicated sales process. Just a straightforward conversation about your business and how Ignova could help.
          </p>
          <div className="actions">
            <Link className="btn primary" href="/book/" data-forward>
              Book a free consultation
            </Link>
            <Link className="btn secondary on-dark" href="/contact/">
              Write to us
            </Link>
          </div>
          <p className="small">Remote consultations throughout the United Kingdom.</p>
        </div>
      </section>
    </main>
  );
}
