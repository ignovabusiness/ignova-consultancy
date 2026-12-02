import { describe, expect, it } from "vitest";
import { AREAS, areaBySlug, areaHref, offeringHref } from "./services";

describe("the services list", () => {
  it("has four areas and 14 offerings, the specialism last", () => {
    expect(AREAS.map((a) => a.name)).toEqual(["ITSM consultancy", "Automation and productivity", "IT strategy and leadership", "Joiners, movers, leavers and returns"]);
    expect(AREAS.flatMap((a) => a.offerings)).toHaveLength(14);
  });

  it("gives every offering a unique section id that is safe in an address", () => {
    const ids = AREAS.flatMap((a) => a.offerings.map((o) => o.id));
    expect(new Set(ids).size).toBe(ids.length);
    for (const id of ids) expect(id).toMatch(/^[a-z][a-z-]*$/);
  });

  it("links an offering to its section on the area page", () => {
    const area = areaBySlug("joiners-movers-leavers")!;
    expect(areaHref(area)).toBe("/services/joiners-movers-leavers/");
    expect(offeringHref(area, area.offerings[2])).toBe("/services/joiners-movers-leavers/#leavers");
  });
});
