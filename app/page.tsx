import type { Metadata } from "next";
import { seoMetadata } from "~/lib/seo";
import Link from "next/link";

// The search engine title and description: lib/seo.ts (DEC-392 item 7).
export const metadata: Metadata = seoMetadata("/");

/**
 * Home, in the Founder's own wording of 3 December 2026 (DEC-394), with the PM's spelling and grammar corrections. The
 * Founder's contractions and capitals are kept (DEC-386). One filled button per view.
 */
export default function Home() {
  return (
    <main id="main">
      <section className="wrap hero home">
        <div className="copy">
          <p className="eyebrow">Ignova IT Service Management Consultancy</p>
          <h1>We help SMEs take control of their IT services.</h1>
          <p className="lede">
            Ignova helps businesses identify and solve inefficiencies in their IT services and processes. We help you design better ways of working and make the improvements stick.
            From onboarding and equipment returns to service management strategy and automation, we work with the tools you already have or help you choose the right ones if needed.
          </p>
          <div className="actions large">
            <Link className="btn primary" href="/book/" data-forward>
              Book a free consultation
            </Link>
            <Link className="btn secondary" href="/services/">
              Explore our services
            </Link>
          </div>
          <p className="note">A free, 30-minute conversation over Teams. No obligation or commitment needed. Offered to businesses based in the UK.</p>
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
            <h2>More control. Less administration.</h2>
            <p className="lede">
              {"IT Service Management isn't about introducing more controls or complicated systems. It is about making sure the right things happen, at the right time, with the right people involved."}
            </p>
            <p className="lede">
              We help businesses understand how their IT services operate, identify opportunities for improvement and develop practical strategies to make things work better. We want
              you to get the most out of your existing capabilities without introducing new ones. We believe in simple solutions that work, and help you reduce waste and operational
              overheads.
            </p>
          </div>
          <div className="cards two">
            <div className="card">
              <p className="n">DESIGN</p>
              <h3>IT Strategy and Service Design</h3>
              <p className="muted">
                Understand how your services operate today and identify where they can work better. We design practical processes, service models, governance and responsibilities aligned
                with ITIL best practice.
              </p>
            </div>
            <div className="card">
              <p className="n">SERVICE MANAGEMENT</p>
              <h3>ITSM Tools, Service Desk and Operations</h3>
              <p className="muted">
                Get more from your existing service management tools or make informed decisions about new platforms. We provide independent advice on platform selection, service desk
                models, operational structures, service catalogues, reporting and service improvement.
              </p>
            </div>
            <div className="card">
              <p className="n">AUTOMATION</p>
              <h3>Process Improvement and Automation</h3>
              <p className="muted">
                Identify repetitive manual activities and opportunities to automate. From request fulfilment and employee lifecycle management to equipment returns and incident, problem
                and change management, we help design efficient processes and define how technology can support them.
              </p>
            </div>
            <div className="card">
              <p className="n">LEADERSHIP</p>
              <h3>Coaching Managers and Assessing Culture</h3>
              <p className="muted">
                The best tech and processes in the world do not fix unmotivated or disparate teams. We help organisations assess culture and find out where improvements can be made. We
                operate with the belief that a happy organisation is a successful one. We help identify barriers to success, challenge assumptions, coach managers and help find a way to
                improve workforce productivity.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="band" id="focus">
        <div className="wrap">
          <div className="band-head">
            <p className="eyebrow">JML</p>
            <h2 className="visually-hidden">Joiners, movers and leavers</h2>
          </div>
          <div className="cards three">
            <div className="card">
              <p className="n">JOINERS</p>
              <h3>Joiners, New Hires and Employee Onboarding</h3>
              <p className="muted">
                Your joiners process gives a new hire their first impression of a company. A new hire without kit or the access they need on day one can create unnecessary stress and give
                the wrong first impression. A complex or uncoordinated joiners process increases the likelihood of this happening.
              </p>
              <p className="muted">
                {"We do not believe that subscription-based platforms are the answer to this. In our experience, the best platforms on the market are only as good as your business's internal processes. We specialise in creating seamless joiner processes that are tailored to your business before considering additional tooling. We can help arrange workshops to understand the process, recommend improvements and help implement them."}
              </p>
            </div>
            <div className="card">
              <p className="n">MOVERS</p>
              <h3>Movers</h3>
              <p className="muted">
                {"One of the most forgotten processes for SMEs is the movers process. Typically, movers will move silently through HR processes and IT will not be made aware. The organisation's global address list then goes out of date, line management reports are no longer correct and most importantly, users retain access to resources that they may no longer need or should have access to. We help businesses understand how they can integrate this process to ensure a smooth transition without effort."}
              </p>
            </div>
            <div className="card">
              <p className="n">LEAVERS</p>
              <h3>Leavers</h3>
              <p className="muted">
                {"The leavers process is the most important process for an organisation's security posture. Getting it wrong creates a risk of unauthorised access, and unreturned equipment creates operational waste which negatively impacts budget. Organisations that operate at one site with everyone in the office have a simple leavers process. The employee provides all equipment to their manager or IT on their last day and their access is disabled. But what about complex organisations that operate at multiple sites and employ remote workers? We know that most organisations have challenges with their leavers processes, which is why we specifically help companies work out a process that is best for them using their existing tools and capabilities."}
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="band grey" id="how">
        <div className="wrap">
          <div className="band-head">
            <h2>How we work with you</h2>
          </div>
          <div className="steps four">
            <div className="step">
              <p className="n">ENGAGE</p>
              <p>
                {"We offer a free 30-minute introductory call to get to know you. We're happy to offer advice, and there is no obligation to proceed further if your question is answered, or you don't feel we are the right fit for your business."}
              </p>
            </div>
            <div className="step">
              <p className="n">DISCOVER</p>
              <p>
                {"If you feel we're the right fit, we will book in a free 60-minute discovery call to discuss a specific problem, need or project in depth. We will come back to you with a high-level Statement of Work within 5 working days with no obligation to proceed. We will work with you until you are happy with the proposal."}
              </p>
            </div>
            <div className="step">
              <p className="n">DELIVERY</p>
              <p>
                We will engage with your stakeholders and deliver the work that was identified through discovery. We will work on this until you are happy, as long as it remains in the
                scope of the proposal.
              </p>
            </div>
            <div className="step">
              <p className="n">IMPROVEMENT</p>
              <p>
                Alongside the delivery, we will document any continuous improvement opportunities we find along the way and provide them to you in a report after closure.
              </p>
            </div>
          </div>
          <div className="card hourly">
            <p className="n">HOURLY CONSULTANCY</p>
            <p className="muted">We also offer consultancy at an hourly rate, which may suit clients better who need advice or small pieces of work.</p>
          </div>
        </div>
      </section>

      <section className="band" id="approach">
        <div className="wrap">
          <div className="band-head">
            <h2>How we do it</h2>
          </div>
          <div className="cards three">
            <div className="card">
              <p className="n">DESIGN</p>
              <p className="muted">
                We assess existing processes and design practical improvements aligned with ITIL best practice. This may include new workflows, service models, governance, roles and
                responsibilities, platform recommendations and opportunities for automation.
              </p>
              <p className="muted">
                The focus is on creating processes that work for the business and the people who use them. We are completely platform agnostic and will not limit your options based on
                your current platforms.
              </p>
            </div>
            <div className="card">
              <p className="n">ADVISE</p>
              <p className="muted">
                We provide independent, practical advice on how to move forward, explaining what needs to change, why it matters and how best to approach it.
              </p>
              <p className="muted">
                This can include prioritised recommendations, technology and platform selection, implementation roadmaps, timescales, costs and business cases to support investment
                decisions.
              </p>
            </div>
            <div className="card">
              <p className="n">EMPOWER</p>
              <p className="muted">Successful change needs people to understand it, support it and embrace it.</p>
              <p className="muted">
                We help communicate and showcase proposed improvements, engage stakeholders and demonstrate how new processes will work and the benefits they bring.
              </p>
              <p className="muted">
                Through knowledge sharing, guidance and practical recommendations, we help your teams build the confidence and understanding to take ownership of the changes and make them
                part of everyday operations.
              </p>
            </div>
          </div>
          <p className="strap">We believe that technology enables change, but people make it happen.</p>
        </div>
      </section>

      <section className="band grey" id="why">
        <div className="wrap">
          <div className="band-head">
            <h2>Why Ignova</h2>
            <p className="lede">
              We offer practical expertise, straightforward advice and meaningful improvement. We focus on delivering realistic improvements rather than promises of perfection.
            </p>
          </div>
          <div className="cards three">
            <div className="card">
              <p className="n">INDEPENDENT ADVICE</p>
              <h3>Your business. Your tools. Your decisions.</h3>
              <p className="muted">
                {"We don't push a particular platform or vendor. We work with the tools you already have and help you make informed decisions when something different is needed. We will only discuss platform options if you want to, or if it is absolutely necessary."}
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
                We measure success by the improvements businesses achieve. Less manual effort, fewer missed activities, better visibility and processes that people can rely on.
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
            A free, remote 30-minute consultation. No obligation. No sales push. Just a straightforward conversation about your business and how Ignova could help.
          </p>
          <div className="actions">
            <Link className="btn primary" href="/book/" data-forward>
              Book a free consultation
            </Link>
            <Link className="btn secondary on-dark" href="/contact/">
              Contact us
            </Link>
          </div>
          <p className="small">Remote consultations offered throughout the United Kingdom.</p>
        </div>
      </section>
    </main>
  );
}
