import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { EngagementSteps } from "./engagement-steps";

describe("EngagementSteps", () => {
  const html = renderToStaticMarkup(<EngagementSteps steps={[{ label: "First", text: "One." }, { label: "Second", text: "Two." }]} stagger={100} />);

  it("is an ordered list of numbered cards, the numbers hidden from screen readers", () => {
    expect(html).toMatch(/^<ol class="steps-even">/);
    expect(html.match(/<li class="step-card"/g)).toHaveLength(2);
    expect(html.match(/<span class="step-num" aria-hidden="true">\d<\/span>/g)).toEqual(['<span class="step-num" aria-hidden="true">1</span>', '<span class="step-num" aria-hidden="true">2</span>']);
    expect(html).toMatch(/<h3 class="label-caps sq-label small-label">First<\/h3><p class="muted">One.<\/p>/);
  });

  it("brings the cards in one after another", () => {
    expect([...html.matchAll(/--d:(\d+)ms/g)].map((m) => m[1])).toEqual(["100"]);
    expect(html.match(/data-reveal=""/g)).toHaveLength(2);
  });
});
