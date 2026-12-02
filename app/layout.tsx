import type { Metadata } from "next";
import localFont from "next/font/local";
import "./site.css";

/** Manrope, served from the site itself (no font service): the Ignova look. */
const manrope = localFont({ src: "./fonts/manrope-latin.woff2", weight: "200 800", display: "swap", variable: "--font-manrope" });

export const metadata: Metadata = {
  title: { default: "Ignova: IT Service Management consultancy", template: "%s | Ignova" },
  // Not indexed until launch: the launch step switches this off.
  robots: { index: false, follow: false },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en-GB" className={manrope.variable}>
      <body>{children}</body>
    </html>
  );
}
