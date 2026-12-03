import type { Metadata } from "next";
import Link from "next/link";
import { FounderProfile } from "~/components/founder-profile";
import { HeroPanel } from "~/components/hero-panel";
import { KeyValueList } from "~/components/key-value-list";
import { PageMotion } from "~/components/motion";
import { PageHero } from "~/components/page-hero";
import { Opener, Plate } from "~/components/plates";
import { founder } from "~/lib/authors";
import { seoMetadata } from "~/lib/seo";

// The search engine title and description: lib/seo.ts (DEC-392 item 7).
export const metadata: Metadata = seoMetadata("/about/");

/** The hero's "In short" panel: what, the specialism, how, and where from. */
const IN_SHORT = [
  ["What", "IT service management consultancy"],
  ["Specialism", "Joiners, movers, leavers, returns"],
  ["How", "Advice and guidance"],
  ["Delivered", "Remotely, from the United Kingdom"],
] as const;

/**
 * About: what Ignova is, the Founder's profile and the approach. The profile (name, photograph, bio) comes from
 * content/authors/founder.md, which the Founder fills in the blog editor (DEC-390 item 3); until then, placeholders.
 *
 * The layout is design 4e3d1101 (DEC-402 batch 2): the dark hero with its "In short" panel; white "The founder"; grey
 * "The approach"; chalk "How Ignova is run", which ends the page with Home's two buttons before the footer.
 */
export default function About() {
  return (
    <main id="main">
      <PageMotion />
      <PageHero
        label="About"
        title="About Ignova"
        lede="Ignova is an independent IT Service Management (ITSM) consultancy. We help businesses find the inefficiencies in their IT services and processes, design better ways of working and make the improvements stick, with a particular focus on joiners, movers, leavers and equipment returns."
        aside={
          <HeroPanel title="In short">
            <KeyValueList items={IN_SHORT} />
          </HeroPanel>
        }
      />

      <Plate theme="white" id="the-founder">
        <div className="wrap">
          <Opener heading="The founder" />
          <FounderProfile author={founder()} />
        </div>
      </Plate>

      <Plate theme="grey" id="the-approach">
        <div className="wrap">
          <Opener
            heading="The approach"
            ledes={
              <>
                <p className="lede">
                  {"Good IT service management isn't about introducing more paperwork or complicated systems. It is about making sure the right things happen, at the right time, with the right people involved. We start with how the process runs today, from the people who run it, design the improvement with them, and give the team the understanding and confidence to own it."}
                </p>
                <p className="lede">
                  {"We advise and guide. We don't push a particular platform or vendor: we work with the tools you already have where possible and help you make informed decisions when something different is needed."}
                </p>
              </>
            }
          />
        </div>
      </Plate>

      <Plate theme="chalk" id="how-ignova-is-run">
        <div className="wrap">
          <Opener
            heading="How Ignova is run"
            ledes={
              <p className="lede">
                Ignova is run from the United Kingdom. Consultations and engagements are delivered remotely, in UK working hours. The company&apos;s legal details are on{" "}
                <Link className="link" href="/company/">
                  Company details
                </Link>
                .
              </p>
            }
          />
          <div className="actions">
            <Link className="btn primary big" href="/book/" data-forward>
              Book a free consultation
            </Link>
            <Link className="btn secondary big" href="/contact/">
              Contact us
            </Link>
          </div>
        </div>
      </Plate>
    </main>
  );
}
