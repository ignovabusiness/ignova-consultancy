import { describe, expect, it } from "vitest";
import { categories, categoryHref } from "./categories";

describe("the Insights categories", () => {
  it("are the four confirmed by the Founder, in the services' order", () => {
    expect(categories().map((c) => c.name)).toEqual(["ITSM consultancy", "Automation and productivity", "IT strategy and leadership", "Joiners, movers, leavers and returns"]);
  });

  it("each have a page address", () => {
    expect(categoryHref({ slug: "joiners-movers-leavers" })).toBe("/insights/category/joiners-movers-leavers/");
  });
});
