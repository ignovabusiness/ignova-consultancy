/**
 * The brand lockup (DEC-400, e7): the logo with its motto tucked in after the "g", under "nova", sized from one
 * variable (--logo-h); the motto's size (--motto-k) and place are measured from the logo file for the heading face.
 * The light version is for white backgrounds, the dark one for charcoal. Never in the header (the motto would be too
 * small).
 */
export function Lockup({ tone = "light", className }: { tone?: "light" | "dark"; className?: string }) {
  const dark = tone === "dark";
  return (
    <div className={["lockup", dark ? "on-dark" : "", className ?? ""].filter(Boolean).join(" ")}>
      {/* eslint-disable-next-line @next/next/no-img-element -- a static export serves the logo as it is */}
      <img src={dark ? "/brand/ignova-logo-light.png" : "/brand/ignova-logo-web.png"} alt="Ignova" width={1580} height={426} />
      <p className="tagline">
        ITSM<span className="dot">.</span> Reignited<span className="dot">.</span>
      </p>
    </div>
  );
}
