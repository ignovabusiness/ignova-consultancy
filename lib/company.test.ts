import { describe, expect, it } from "vitest";
import { COMPANY, companyNumber, officeLine } from "./company";

describe("company details (DEC-396)", () => {
  it("are the Founder's, with the number shown as pending until it is issued", () => {
    expect(COMPANY.name).toBe("Ignova Limited");
    expect(officeLine()).toBe("Suite A, 82 James Carter Road, Mildenhall, Suffolk, IP28 7DE, United Kingdom");
    expect(companyNumber()).toBe(COMPANY.number || "Pending registration");
  });
});
