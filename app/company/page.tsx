import type { Metadata } from "next";
import { seoMetadata } from "~/lib/seo";
import { HELLO_EMAIL, PRIVACY_EMAIL } from "~/lib/site";

// The search engine title and description: lib/seo.ts (DEC-392 item 7).
export const metadata: Metadata = seoMetadata("/company/");

/**
 * The details a UK company must show on its website. The company's registered details are not known yet: they are
 * placeholders until the Founder gives them (never invented numbers).
 */
const DETAILS: [string, string][] = [
  ["Company name", "[To be added before launch]"],
  ["Company number", "[To be added before launch]"],
  ["Registered office", "[To be added before launch]"],
  ["Contact", `${HELLO_EMAIL} · ${PRIVACY_EMAIL}`],
];

export default function Company() {
  return (
    <main id="main">
      <article className="wrap text-page">
        <p className="eyebrow">Company</p>
        <h1>Company details</h1>
        <p className="lede">The legal details of the company behind Ignova.</p>
        <dl className="facts">
          {DETAILS.map(([label, value]) => (
            <div key={label}>
              <dt>{label}</dt>
              <dd>{value}</dd>
            </div>
          ))}
        </dl>
      </article>
    </main>
  );
}
