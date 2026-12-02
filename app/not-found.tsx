import Link from "next/link";

/** The page for an address that does not exist (out/404.html). */
export default function NotFound() {
  return (
    <main id="main">
      <section className="wrap text-page">
        <p className="eyebrow">Page not found</p>
        <h1>This page does not exist</h1>
        <p className="lede">The address may be mistyped, or the page may have moved.</p>
        <div className="actions">
          <Link className="btn primary" href="/">
            Go to the home page
          </Link>
          <Link className="btn secondary" href="/services/">
            See our services
          </Link>
        </div>
      </section>
    </main>
  );
}
