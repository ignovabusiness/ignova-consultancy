import { describe, expect, it } from "vitest";
import { COMPANY, legalLine, officeLine } from "./company";

describe("company details (DEC-396)", () => {
  it("are the Founder's, with the number Companies House issued", () => {
    expect(COMPANY.name).toBe("Ignova Limited");
    expect(COMPANY.number).toBe("17618398");
    expect(COMPANY.registeredIn).toBe("England and Wales");
    expect(officeLine()).toBe("Suite A, 82 James Carter Road, Mildenhall, Suffolk, IP28 7DE, United Kingdom");
  });

  it("make the footer's legal line in the Founder's words", () => {
    expect(legalLine(2026)).toBe(
      "© 2026 Ignova Limited. Registered in England and Wales, company number 17618398. Registered office: Suite A, 82 James Carter Road, Mildenhall, Suffolk, IP28 7DE, United Kingdom.",
    );
  });
});
