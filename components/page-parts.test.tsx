import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { HeroPanel } from "./hero-panel";
import { KeyValueList } from "./key-value-list";
import { HERO_NOTE, PageHero } from "./page-hero";

describe("the hero panel", () => {
  it("is an aside named by its h2", () => {
    const html = renderToStaticMarkup(
      <HeroPanel title="In short">
        <p>x</p>
      </HeroPanel>,
    );
    expect(html).toMatch(/^<aside class="hero-panel" aria-labelledby="hero-panel-title"/);
    expect(html).toContain('<h2 class="label-caps sq-label" id="hero-panel-title">In short</h2>');
    expect(html).toContain("<p>x</p>");
  });
});

describe("the key-value list", () => {
  it("is a definition list, a term and its value in each pair", () => {
    const html = renderToStaticMarkup(
      <KeyValueList
        items={[
          ["Areas", "ITSM"],
          ["How", "Advice"],
        ]}
      />,
    );
    expect(html).toBe('<dl class="kv"><div><dt>Areas</dt><dd>ITSM</dd></div><div><dt>How</dt><dd>Advice</dd></div></dl>');
  });
});

describe("the inner page hero", () => {
  it("has the label, one h1, the lede, both buttons and Home's note", () => {
    const html = renderToStaticMarkup(<PageHero label="Services" title="A title" lede="A lede." />);
    expect(html.match(/<h1/g)).toHaveLength(1);
    expect(html).toContain('<p class="label-caps sq-label">Services</p>');
    expect(html).toContain('<p class="lede">A lede.</p>');
    expect(html).toMatch(/href="\/book\/?"/);
    expect(html).toContain(">Contact us</a>");
    expect(html).toContain(HERO_NOTE);
    expect(HERO_NOTE).toBe("A free, 30-minute conversation over Teams. No obligation or commitment needed. Offered to businesses based in the UK.");
  });

  it("leaves the buttons out when the panel carries the page's action", () => {
    const html = renderToStaticMarkup(<PageHero label="Book" title="t" lede="l" buttons={false} aside={<aside>panel</aside>} />);
    expect(html).not.toContain('class="actions"');
    expect(html).toContain("<aside>panel</aside>");
  });
});
