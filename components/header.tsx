"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { AREAS, areaHref, offeringHref } from "~/lib/services";

const NAV = [
  { href: "/insights/", label: "Insights" },
  { href: "/about/", label: "About" },
  { href: "/contact/", label: "Contact" },
];

const Chevron = ({ className }: { className?: string }) => (
  <svg className={className} viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M3 4.5 6 7.5 9 4.5" />
  </svg>
);

/**
 * The header on every page: the logo; Services (a disclosure that opens the mega menu, never on hover alone), Insights,
 * About and Contact; the outlined "Book a free consultation". Below 1024px a menu button opens a full-width sheet with
 * Services as an accordion. The menu's links are in the page's HTML even while closed, so search engines see them.
 */
export function Header() {
  const pathname = usePathname() ?? "/";
  // Each menu remembers the page it was opened on, so going to another page closes it.
  const [megaAt, setMegaAt] = useState<string | null>(null);
  const [sheetAt, setSheetAt] = useState<string | null>(null);
  const mega = megaAt === pathname;
  const sheet = sheetAt === pathname;
  const setMega = (open: boolean | ((was: boolean) => boolean)) => setMegaAt((typeof open === "function" ? open(mega) : open) ? pathname : null);
  const setSheet = (open: boolean | ((was: boolean) => boolean)) => setSheetAt((typeof open === "function" ? open(sheet) : open) ? pathname : null);
  const megaButton = useRef<HTMLButtonElement>(null);
  const menuButton = useRef<HTMLButtonElement>(null);
  const header = useRef<HTMLElement>(null);
  const current = (href: string) => (pathname === href || (href !== "/" && pathname.startsWith(href)) ? "page" : undefined);

  // While the phone sheet is open, the page behind it does not scroll.
  useEffect(() => {
    document.body.classList.toggle("menu-open", sheet);
    return () => document.body.classList.remove("menu-open");
  }, [sheet]);

  // Escape closes a menu and returns focus to its button; a click outside the header closes them.
  useEffect(() => {
    if (!mega && !sheet) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      if (mega) megaButton.current?.focus();
      if (sheet) menuButton.current?.focus();
      setMegaAt(null);
      setSheetAt(null);
    };
    const onClick = (e: MouseEvent) => {
      if (header.current && !header.current.contains(e.target as Node)) {
        setMegaAt(null);
        setSheetAt(null);
      }
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("click", onClick);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("click", onClick);
    };
  }, [mega, sheet]);

  // A link to a section of the page already open still closes the menu.
  const close = () => {
    setMega(false);
    setSheet(false);
  };

  return (
    <header className="topbar" ref={header}>
      <div className="wrap">
        <Link className="logo" href="/" aria-label="Ignova home">
          {/* eslint-disable-next-line @next/next/no-img-element -- a static export serves the logo as it is */}
          <img src="/brand/ignova-logo-web.png" alt="Ignova" width={1580} height={426} />
        </Link>
        <nav className="main" aria-label="Main">
          <button
            ref={megaButton}
            type="button"
            aria-expanded={mega}
            aria-controls="services-menu"
            aria-current={pathname.startsWith("/services/") ? "page" : undefined}
            onClick={() => setMega((open) => !open)}
          >
            Services
            <Chevron className="chev" />
          </button>
          {NAV.map((n) => (
            <Link key={n.href} href={n.href} aria-current={current(n.href)}>
              {n.label}
            </Link>
          ))}
        </nav>
        <div className="right">
          <Link className="btn secondary" href="/book/">
            Book a free consultation
          </Link>
          <button ref={menuButton} type="button" className="menu" aria-label="Menu" aria-expanded={sheet} aria-controls="site-menu" onClick={() => setSheet((open) => !open)}>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
              {sheet ? <path d="M6 6l12 12M18 6 6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
            </svg>
          </button>
        </div>
      </div>

      <div className="mega" id="services-menu" hidden={!mega}>
        <div className="wrap">
          <div className="mega-grid">
            {AREAS.map((area) => (
              <div className="mega-col" key={area.slug}>
                <Link className="mega-cat" href={areaHref(area)} onClick={close}>
                  {area.name} →
                </Link>
                <ul>
                  {area.offerings.map((o) => (
                    <li key={o.id}>
                      <Link href={offeringHref(area, o)} onClick={close}>
                        <b>{o.name}</b>
                        <span>{o.summary}</span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <div className="mega-foot">
            <Link className="link" href="/services/" onClick={close}>
              All services →
            </Link>
            <Link className="link" href="/book/" onClick={close}>
              Book a free consultation →
            </Link>
          </div>
        </div>
      </div>

      <nav className="sheet-menu" id="site-menu" aria-label="Menu" hidden={!sheet}>
        <details>
          <summary>
            Services
            <Chevron />
          </summary>
          {AREAS.map((area) => (
            <div key={area.slug}>
              <p className="group">{area.name}</p>
              <ul>
                {area.offerings.map((o) => (
                  <li key={o.id}>
                    <Link href={offeringHref(area, o)} onClick={close}>
                      {o.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
          <Link className="all" href="/services/" onClick={close}>
            All services →
          </Link>
        </details>
        {NAV.map((n) => (
          <Link key={n.href} href={n.href} aria-current={current(n.href)} onClick={close}>
            {n.label}
          </Link>
        ))}
        <Link href="/book/" aria-current={current("/book/")} onClick={close}>
          Book a free consultation
        </Link>
      </nav>
    </header>
  );
}
