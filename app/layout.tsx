import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { Analytics } from "~/components/analytics";
import { Footer } from "~/components/footer";
import { Header } from "~/components/header";
import { INDEXABLE, organizationJsonLd, SITE_URL } from "~/lib/site";
import "./site.css";

/** Manrope, served from the site itself (no font service): the Ignova look. */
const manrope = localFont({ src: "./fonts/manrope-latin.woff2", weight: "200 800", display: "swap", variable: "--font-manrope" });

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: "Ignova: IT Service Management consultancy", template: "%s | Ignova" },
  description: "Independent IT Service Management advice: processes, platforms, automation and leadership, with a specialism in joiners, movers, leavers and equipment returns.",
  // Not indexed until launch (NEXT_PUBLIC_INDEXABLE=true at build switches it on).
  robots: INDEXABLE ? { index: true, follow: true } : { index: false, follow: false },
  openGraph: { siteName: "Ignova", locale: "en_GB", type: "website" },
};

export const viewport: Viewport = { themeColor: "#ffffff" };

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en-GB" className={manrope.variable}>
      <body>
        <a className="skip" href="#main">
          Skip to the content
        </a>
        <div className="page">
          <div className="glow" aria-hidden="true" />
          <Header />
          {children}
        </div>
        <Footer />
        <Analytics />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd()).replace(/</g, "\\u003c") }} />
      </body>
    </html>
  );
}
