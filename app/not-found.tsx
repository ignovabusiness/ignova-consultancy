import Link from "next/link";
import { PageMotion } from "~/components/motion";
import { PageHero } from "~/components/page-hero";

/**
 * The page for an address that does not exist (out/404.html). Design 4e3d1101 (DEC-402 batch 2): the dark hero with
 * the two ways on, and no second column; then the footer.
 */
export default function NotFound() {
  return (
    <main id="main">
      <PageMotion />
      <PageHero
        label="Page not found"
        title="This page does not exist"
        lede="The address may be mistyped, or the page may have moved."
        note={false}
        actions={
          <>
            <Link className="btn primary big" href="/" data-forward>
              Go to the home page
            </Link>
            <Link className="btn secondary big on-dark" href="/services/">
              See our services
            </Link>
          </>
        }
      />
    </main>
  );
}
