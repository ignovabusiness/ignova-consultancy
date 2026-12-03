import type { Metadata } from "next";
import Link from "next/link";
import { HomeMotion } from "~/components/home/motion";
import { HandQuote, HeroPlaceholder, Label, Opener, Plate, reveal } from "~/components/home/parts";
import { seoMetadata } from "~/lib/seo";
import "./home.css";

// The search engine title and description: lib/seo.ts (DEC-392 item 7).
export const metadata: Metadata = seoMetadata("/");

/** The delay between the cards of one row as they arrive (motion only). */
const STAGGER = 110;

/**
 * Home, in the Founder's own wording of 3 December 2026 (DEC-394), with the PM's spelling and grammar corrections. The
 * Founder's contractions and capitals are kept (DEC-386). The layout is design e7 (DEC-400; round 7's page, e6, which
 * round 8 left unchanged for Home): a dark hero, then full-width plates. Labels are typed in sentence case and shown in
 * capitals by the stylesheet, so screen readers read them as words. Styles: app/home.css; pieces: components/home/.
 */
export default function Home() {
  return (
    <main id="main" className="home">
      <HomeMotion />

      <section className="home-hero dark">
        <div className="wrap hero-grid">
          <div className="copy">
            <Label square={false}>Ignova IT Service Management Consultancy</Label>
            <h1 data-wipe="">
              <span className="w">
                We help SMEs <span className="ember">take control</span> of their IT services.
              </span>
            </h1>
            <p className="lede">
              Ignova helps businesses identify and solve inefficiencies in their IT services and processes. We help you design better ways of working and make the improvements stick.
              From onboarding and equipment returns to service management strategy and automation, we work with the tools you already have or help you choose the right ones if needed.
            </p>
            <div className="actions">
              <Link className="btn primary big" href="/book/" data-forward>
                Book a free consultation
              </Link>
              <Link className="btn secondary big on-dark" href="/services/">
                Explore our services
              </Link>
            </div>
            <p className="note">A free, 30-minute conversation over Teams. No obligation or commitment needed. Offered to businesses based in the UK.</p>
          </div>
          <HeroPlaceholder />
        </div>
      </section>

      <Plate theme="grey" id="what">
        <div className="wrap">
          <Opener
            label="What we do"
            labelSquare={false}
            heading="More control. Less administration."
            ledes={
              <>
                <p className="lede">
                  {"IT Service Management isn't about introducing more controls or complicated systems. It is about making sure the right things happen, at the right time, with the right people involved."}
                </p>
                <p className="lede">
                  We help businesses understand how their IT services operate, identify opportunities for improvement and develop practical strategies to make things work better. We
                  want you to get the most out of your existing capabilities without introducing new ones. We believe in simple solutions that work, and help you reduce waste and
                  operational overheads.
                </p>
              </>
            }
          />
          <div className="rows">
            {WHAT.map((item, i) => (
              <div className="row" key={item.heading} {...reveal(i * STAGGER)}>
                <div className="t">
                  <Label square={false} className="small-label">
                    {item.label}
                  </Label>
                  <h3>{item.heading}</h3>
                </div>
                <p className="muted">{item.text}</p>
              </div>
            ))}
          </div>
        </div>
      </Plate>

      <Plate theme="white" id="jml">
        <div className="wrap">
          <Opener label="JML" labelSquare={false} heading="JML processes that work" />
          <div className="cols-3">
            <div className="col" {...reveal(0)}>
              <h3>Joiners</h3>
              <p className="muted">
                Your joiners process gives a new hire their first impression of a company. A new hire without kit or the access they need on day one can create unnecessary stress and give
                the wrong first impression. A complex or uncoordinated joiners process increases the likelihood of this happening.
              </p>
              <p className="muted">
                {"A new subscription platform isn't always the answer. In our experience, the best platforms on the market are only as good as your business's internal processes. We specialise in creating seamless joiner processes that are tailored to your business before considering additional tooling. We can help arrange workshops to understand the process, recommend improvements and help implement them."}
              </p>
            </div>
            <div className="col" {...reveal(STAGGER)}>
              <h3>Movers</h3>
              <p className="muted">
                {"One of the most forgotten processes for SMEs is the movers process. Typically, movers will move silently through HR processes and IT will not be made aware. The organisation's global address list then goes out of date, line management reports are no longer correct and most importantly, users retain access to resources that they may no longer need or should have access to. We help businesses understand how they can integrate this process to ensure a smooth transition without effort."}
              </p>
            </div>
            <div className="col" {...reveal(2 * STAGGER)}>
              <h3>Leavers</h3>
              <p className="muted">
                {"The leavers process is the most important process for an organisation's security posture. Getting it wrong creates a risk of unauthorised access, and unreturned equipment creates operational waste which negatively impacts budget. Organisations that operate at one site with everyone in the office have a simple leavers process. The employee provides all equipment to their manager or IT on their last day and their access is disabled. But what about complex organisations that operate at multiple sites and employ remote workers? We know that most organisations have challenges with their leavers processes, which is why we specifically help companies work out a process that is best for them using their existing tools and capabilities."}
              </p>
            </div>
          </div>
        </div>
      </Plate>

      <Plate theme="chalk" id="work">
        <div className="wrap">
          <Opener heading="How we work with you" />
          <ol className="steps-even">
            {STEPS.map((step, i) => (
              <li className="step-card" key={step.label} {...reveal(i * 120)}>
                <span className="step-num" aria-hidden="true">
                  {i + 1}
                </span>
                <Label as="h3" square={false} className="small-label">
                  {step.label}
                </Label>
                <p className="muted">{step.text}</p>
              </li>
            ))}
          </ol>
          <div className="hourly" {...reveal()}>
            <Label>Hourly consultancy</Label>
            <p className="muted">We also offer consultancy at an hourly rate, which may better suit clients who need advice or small pieces of work.</p>
          </div>
        </div>
      </Plate>

      <Plate theme="white" id="do">
        <div className="wrap">
          <Opener heading="How we do it" />
          <div className="cols-3">
            <div className="col stmt" {...reveal(0)}>
              <Label as="h3">Design</Label>
              <p className="muted">
                We assess existing processes and design practical improvements aligned with ITIL best practice. This may include new workflows, service models, governance, roles and
                responsibilities, platform recommendations and opportunities for automation.
              </p>
              <p className="muted">
                The focus is on creating processes that work for the business and the people who use them. We are completely platform agnostic and will not limit your options based on
                your current platforms.
              </p>
            </div>
            <div className="col stmt" {...reveal(STAGGER)}>
              <Label as="h3">Advise</Label>
              <p className="muted">
                We provide independent, practical advice on how to move forward, explaining what needs to change, why it matters and how best to approach it.
              </p>
              <p className="muted">
                This can include prioritised recommendations, technology and platform selection, implementation roadmaps, timescales, costs and business cases to support investment
                decisions.
              </p>
            </div>
            <div className="col stmt" {...reveal(2 * STAGGER)}>
              <Label as="h3">Empower</Label>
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
          <HandQuote before="We believe that technology enables change, but " underlined="people make it happen" after="." />
        </div>
      </Plate>

      <Plate theme="grey" id="why">
        <div className="wrap">
          <Opener
            heading="Why choose Ignova"
            ledes={
              <p className="lede">
                We offer practical expertise, straightforward advice and meaningful improvement. We focus on delivering realistic improvements rather than promises of perfection.
              </p>
            }
          />
          <div className="cols-3">
            {WHY.map((item, i) => (
              <div className="col stmt" key={item.label} {...reveal(i * STAGGER)}>
                <Label>{item.label}</Label>
                <h3>{item.heading}</h3>
                <p className="muted">{item.text}</p>
              </div>
            ))}
          </div>
        </div>
      </Plate>

      <Plate theme="dark" className="end">
        <div className="wrap close">
          <h2 data-wipe="">
            <span className="w">What could your business do with fewer manual processes?</span>
          </h2>
          <p className="lede" {...reveal()}>
            You probably already know which processes take too much time, rely on too many people or never seem to run quite as smoothly as they should.
          </p>
          <p className="lede strong" {...reveal()}>
            {"Let's talk about making them better."}
          </p>
          <p className="lede" {...reveal()}>
            A free, remote 30-minute consultation. No obligation. No sales push. Just a straightforward conversation about your business and how Ignova could help.
          </p>
          <div className="actions">
            <Link className="btn primary big" href="/book/" data-forward>
              Book a free consultation
            </Link>
            <Link className="btn secondary big on-dark" href="/contact/">
              Contact us
            </Link>
          </div>
          <p className="small">Remote consultations offered throughout the United Kingdom.</p>
        </div>
      </Plate>
    </main>
  );
}

/** What we do: four rows, the label and heading beside the text. */
const WHAT = [
  {
    label: "Design",
    heading: "IT Strategy and Service Design",
    text: "Understand how your services operate today and identify where they can work better. We design practical processes, service models, governance and responsibilities aligned with ITIL best practice.",
  },
  {
    label: "Service management",
    heading: "ITSM Tools, Service Desk and Operations",
    text: "Get more from your existing service management tools or make informed decisions about new platforms. We provide independent advice on platform selection, service desk models, operational structures, service catalogues, reporting and service improvement.",
  },
  {
    label: "Automation",
    heading: "Process Improvement and Automation",
    text: "Identify repetitive manual activities and opportunities to automate. From request fulfilment and employee lifecycle management to equipment returns and incident, problem and change management, we help design efficient processes and define how technology can support them.",
  },
  {
    label: "Leadership",
    heading: "Coaching Managers and Assessing Culture",
    text: "The best tech and processes in the world do not fix unmotivated or disparate teams. We help organisations assess culture and find out where improvements can be made. We operate with the belief that a happy organisation is a successful one. We help identify barriers to success, challenge assumptions, coach managers and help find a way to improve workforce productivity.",
  },
];

/** How we work with you: the four stages, in order. */
const STEPS = [
  {
    label: "Engage",
    text: "We offer a free 30-minute introductory call to get to know you. We're happy to offer advice, and there is no obligation to proceed further if your question is answered, or you don't feel we are the right fit for your business.",
  },
  {
    label: "Discover",
    text: "If you feel we're the right fit, we will book in a free 60-minute discovery call to discuss a specific problem, need or project in depth. We will come back to you with a high-level Statement of Work within 5 working days with no obligation to proceed. We will work with you until you are happy with the proposal.",
  },
  {
    label: "Delivery",
    text: "We will engage with your stakeholders and deliver the work that was identified through discovery. We will work on this until you are happy, as long as it remains in the scope of the proposal.",
  },
  {
    label: "Improvement",
    text: "Alongside the delivery, we will document any continuous improvement opportunities we find along the way and provide them to you in a report after closure.",
  },
];

/** Why choose Ignova: three statements. */
const WHY = [
  {
    label: "Independent advice",
    heading: "Your business. Your tools. Your decisions.",
    text: "We don't push a particular platform or vendor. We work with the tools you already have and help you make informed decisions when something different is needed. We will only discuss platform options if you want to, or if it is absolutely necessary.",
  },
  {
    label: "People-focused",
    heading: "Technology and processes are only part of the answer.",
    text: "We recognise that successful change depends on people. We help engage stakeholders, communicate improvements and give teams the understanding and confidence to embrace new ways of working.",
  },
  {
    label: "Less administration, more control",
    heading: "Results you can see.",
    text: "We measure success by the improvements businesses achieve. Less manual effort, fewer missed activities, better visibility and processes that people can rely on.",
  },
];
