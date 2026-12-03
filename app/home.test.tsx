import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import Home from "./page";

// Home's markup (DEC-400 part B): the order screen readers and search engines meet, whatever the layout shows.
const html = renderToStaticMarkup(<Home />);
const text = (s: string) =>
  s
    .replace(/<svg[\s\S]*?<\/svg>/g, "")
    .replace(/<[^>]+>/g, "")
    .replace(/&#x27;/g, "'")
    .replace(/&amp;/g, "&")
    .trim();
const all = (re: RegExp) => [...html.matchAll(re)].map((m) => text(m[1]));

describe("Home", () => {
  it("has one main heading, then a heading for each plate in order", () => {
    expect(all(/<h1[^>]*>([\s\S]*?)<\/h1>/g)).toEqual(["We help SMEs take control of their IT services."]);
    expect(all(/<h2[^>]*>([\s\S]*?)<\/h2>/g)).toEqual([
      "More control. Less administration.",
      "JML processes that work",
      "How we work with you",
      "How we do it",
      "Why choose Ignova",
      "What could your business do with fewer manual processes?",
    ]);
  });

  it("puts each opener's heading before its lede paragraphs", () => {
    for (const opener of html.match(/<div class="opener has-ledes">[\s\S]*?<\/div><\/div>/g) ?? []) {
      expect(opener.indexOf("<h2")).toBeGreaterThan(-1);
      expect(opener.indexOf("<h2")).toBeLessThan(opener.indexOf('class="lede"'));
    }
    expect(html.match(/opener has-ledes/g)).toHaveLength(2);
  });

  it("types its labels in sentence case (the stylesheet shows them in capitals)", () => {
    const labels = all(/<(?:p|h3) class="label-caps[^"]*"[^>]*>([\s\S]*?)<\/(?:p|h3)>/g);
    expect(labels.length).toBeGreaterThan(15);
    for (const label of labels) {
      const acronymOnly = /^[A-Z]{2,4}$/.test(label);
      expect(acronymOnly || label !== label.toUpperCase(), label).toBe(true);
    }
  });

  it("has the one handwritten quotation, its underline hidden from screen readers", () => {
    expect(html.match(/class="hand-quote"/g)).toHaveLength(1);
    expect(all(/<p class="hand-quote"[^>]*>([\s\S]*?)<\/p>/g)).toEqual(["“We believe that technology enables change, but people make it happen.”"]);
    expect(html).toMatch(/<svg class="hand-line"[^>]*aria-hidden="true"/);
  });

  it("keeps the hero picture a placeholder hidden from screen readers until the real picture (and its alt text) arrives", () => {
    expect(html).toMatch(/<div class="hero-ph" aria-hidden="true">/);
    expect(html).not.toMatch(/<img /);
  });

  it("hides nothing in its HTML: without the script, the page is its settled state", () => {
    expect(html).not.toMatch(/opacity|clip-path|class="[^"]*\bmotion\b/);
  });

  it("offers the consultation and the services from the hero, and the consultation and contact at the close", () => {
    // Outside Next, next/link drops the trailing slash; the build keeps it (trailingSlash in next.config).
    const links = [...html.matchAll(/<a ([^>]*class="btn [^"]+"[^>]*)>/g)].map((m) => `${/class="btn ([^"]+)"/.exec(m[1])![1]} ${/href="([^"]+?)\/?"/.exec(m[1])![1]}`);
    expect(links).toEqual(["primary big /book", "secondary big on-dark /services", "primary big /book", "secondary big on-dark /contact"]);
  });

  it("numbers the four stages as an ordered list", () => {
    expect(all(/<li class="step-card"[^>]*>([\s\S]*?)<\/li>/g).map((s) => s.slice(0, 9))).toEqual(["1EngageWe", "2Discover", "3Delivery", "4Improvem"]);
  });
});
