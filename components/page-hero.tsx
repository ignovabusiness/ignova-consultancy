import Link from "next/link";
import type { ReactNode } from "react";

/** Home's note under the hero's buttons, shown in every hero (the PM's alignment with Home, DEC-402). */
export const HERO_NOTE = "A free, 30-minute conversation over Teams. No obligation or commitment needed. Supporting UK businesses.";

/**
 * An inner page's hero (DEC-402): Home's dark dotted hero with the page's label, its heading (smaller than Home's
 * statement, so long titles stay to a few lines), the lede, the two buttons and Home's note, and a second column (a
 * HeroPanel, or a picture where one earns the place). A page whose panel carries its one action (Book) passes
 * buttons={false}. A page with other buttons passes them as actions (404: home and services; Contact: Book only),
 * and a line after the buttons as extra (Contact's company-details line). A label that is not a string is rendered as
 * it is (an Insights category's breadcrumb); with no lede, or an empty one, there is no lede paragraph.
 * Styles: .page-hero in app/pages.css.
 */
export function PageHero({
  label,
  title,
  lede,
  aside,
  buttons = true,
  actions,
  extra,
  note = true,
}: {
  label: ReactNode;
  title: string;
  lede?: ReactNode;
  aside?: ReactNode;
  buttons?: boolean;
  actions?: ReactNode;
  extra?: ReactNode;
  note?: boolean;
}) {
  return (
    <section className="page-hero dark dark-hero">
      <div className="wrap hero-grid">
        <div className="copy">
          {typeof label === "string" ? <p className="label-caps sq-label">{label}</p> : label}
          <h1 data-wipe="">
            <span className="w">{title}</span>
          </h1>
          {typeof lede === "string" ? lede && <p className="lede">{lede}</p> : lede}
          {buttons && (
            <div className="actions">
              {actions ?? (
                <>
                  <Link className="btn primary big" href="/book/" data-forward>
                    <span>
                      Book a free <span className="nowrap">30-minute</span> consultation
                    </span>
                  </Link>
                  <Link className="btn secondary big on-dark" href="/contact/">
                    Contact us
                  </Link>
                </>
              )}
            </div>
          )}
          {extra}
          {note && <p className="note">{HERO_NOTE}</p>}
        </div>
        {aside}
      </div>
    </section>
  );
}
