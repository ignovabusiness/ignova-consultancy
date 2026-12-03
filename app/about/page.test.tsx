import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import About from "./page";

// About (DEC-402 batch 2, design 4e3d1101), with the shipped profile (content/authors/founder.md: placeholders).
const html = renderToStaticMarkup(<About />);
const text = (s: string) => s.replace(/<svg[\s\S]*?<\/svg>/g, "").replace(/<[^>]+>/g, "").replace(/&#x27;/g, "'").replace(/\s+/g, " ").trim();

describe("About", () => {
  it("has one main heading, the In short panel, then the three plates in order", () => {
    expect([...html.matchAll(/<h1[^>]*>([\s\S]*?)<\/h1>/g)].map((m) => text(m[1]))).toEqual(["About Ignova"]);
    expect([...html.matchAll(/<h2[^>]*>([\s\S]*?)<\/h2>/g)].map((m) => text(m[1]))).toEqual(["In short", "The founder", "The approach", "How Ignova is run"]);
    expect([...html.matchAll(/<section class="([^"]+)"(?: id="([^"]+)")?/g)].map((m) => `${m[1]}${m[2] ? `#${m[2]}` : ""}`)).toEqual([
      "page-hero dark dark-hero",
      "plate white#the-founder",
      "plate grey#the-approach",
      "plate chalk#how-ignova-is-run",
    ]);
  });

  it("keeps the In short pairs, and the page's buttons in the hero and at the end, not in the panel", () => {
    expect([...html.matchAll(/<dt>([^<]+)<\/dt><dd>([^<]+)<\/dd>/g)].map((m) => `${m[1]}: ${m[2]}`)).toEqual([
      "What: IT service management consultancy",
      "Specialism: Joiners, movers, leavers, returns",
      "How: Advice and guidance",
      "Delivered: Remotely, from the United Kingdom",
    ]);
    const panel = html.slice(html.indexOf('<aside class="hero-panel'), html.indexOf("</aside>"));
    expect(panel).not.toMatch(/class="btn/);
    const buttons = [...html.matchAll(/<a [^>]*class="btn ([^"]+)"[^>]*href="([^"]+?)\/?"|<a [^>]*href="([^"]+?)\/?"[^>]*class="btn ([^"]+)"/g)].map((m) => `${m[1] ?? m[4]} ${m[2] ?? m[3]}`);
    expect(buttons).toEqual(["primary big /book", "secondary big on-dark /contact", "primary big /book", "secondary big /contact"]);
  });

  it("has main's words, the Company details link in its sentence, and the profile's placeholders", () => {
    const t = text(html);
    expect(t).toContain("Ignova is run from the United Kingdom. Consultations and engagements are delivered remotely, in UK working hours. The company's legal details are on Company details.");
    expect(t).toContain("Good IT service management isn't about introducing more paperwork or complicated systems.");
    expect(t).toContain("[Founder's name] · Founder, Ignova");
    expect(html).toMatch(/<a class="link" href="\/company\/?">Company details<\/a>/);
  });
});
