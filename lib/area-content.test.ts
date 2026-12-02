import { describe, expect, it } from "vitest";
import { AREA_CONTENT } from "./area-content";
import { AREAS } from "./services";

describe("the area pages' words", () => {
  it("have a page for every area, with a section for every offering in the menu's order", () => {
    expect(AREA_CONTENT.map((a) => a.slug)).toEqual(AREAS.map((a) => a.slug));
    for (const area of AREAS) {
      const content = AREA_CONTENT.find((a) => a.slug === area.slug)!;
      expect(content.sections.map((s) => s.id)).toEqual(area.offerings.map((o) => o.id));
    }
  });

  it("keep search descriptions within about 160 characters", () => {
    for (const a of AREA_CONTENT) expect(a.description.length, a.slug).toBeLessThanOrEqual(160);
  });
});
