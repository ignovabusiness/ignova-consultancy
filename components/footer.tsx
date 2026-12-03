import Link from "next/link";
import { categories, categoryHref } from "~/lib/categories";
import { AREAS, areaHref } from "~/lib/services";

/** The footer on every page: what Ignova is, the services, Insights, the company and the legal pages. */
export function Footer() {
  const columns: { title: string; links: { href: string; label: string }[] }[] = [
    { title: "Services", links: [...AREAS.map((a) => ({ href: areaHref(a), label: a.name })), { href: "/services/", label: "All services" }] },
    { title: "Insights", links: [{ href: "/insights/", label: "All articles" }, ...categories().map((c) => ({ href: categoryHref(c), label: c.name }))] },
    {
      title: "Company",
      links: [
        { href: "/about/", label: "About" },
        { href: "/contact/", label: "Contact" },
        { href: "/book/", label: "Book a free consultation" },
        { href: "/company/", label: "Company details" },
        { href: "/security/", label: "Security reporting policy" },
      ],
    },
    {
      title: "Legal",
      links: [
        { href: "/privacy/", label: "Privacy notice" },
        { href: "/cookies/", label: "Cookies" },
        { href: "/terms/", label: "Website terms of use" },
        { href: "/accessibility/", label: "Accessibility statement" },
      ],
    },
  ];
  return (
    <footer className="site" id="site-footer">
      <div className="wrap">
        <div className="cols">
          <div className="brand">
            {/* eslint-disable-next-line @next/next/no-img-element -- a static export serves the logo as it is */}
            <img src="/brand/ignova-logo-light.png" alt="Ignova" width={1580} height={426} />
            <p className="tagline">ITSM. Reignited.</p>
            <p>
              An IT Service Management consultancy: advice and guidance on processes, platforms, automation and leadership, with a specialism in joiners, movers, leavers and
              equipment returns. Run from the United Kingdom.
            </p>
          </div>
          {columns.map((col) => (
            <div className="col" key={col.title}>
              <h2>{col.title}</h2>
              <ul>
                {col.links.map((l) => (
                  <li key={l.href}>
                    <Link href={l.href}>{l.label}</Link>
                  </li>
                ))}
              </ul>
              {col.title === "Legal" && <span className="legal-note">This site sets no cookies for visitors and shows no consent banner. Its visitor statistics are cookie-free.</span>}
            </div>
          ))}
        </div>
        <p className="legal">© {new Date().getFullYear()} Ignova. Company name, number and registered address as on Company details.</p>
      </div>
    </footer>
  );
}
