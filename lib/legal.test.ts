import { describe, expect, it } from "vitest";
import { legalDocs, longDate } from "./legal";

describe("the legal pages", () => {
  it("are the five pages the footer links to, each a draft for legal review", () => {
    const docs = legalDocs();
    expect(docs.map((d) => d.slug).sort()).toEqual(["accessibility", "cookies", "privacy", "security", "terms"]);
    for (const d of docs) {
      expect(d.draftForReview, d.slug).toBe(true);
      expect(d.updated, d.slug).toMatch(/^\d{4}-\d{2}-\d{2}$/);
    }
  });

  it("describe only what the site does: no cookies, cookie-free statistics, the two addresses", () => {
    const text = Object.fromEntries(legalDocs().map((d) => [d.slug, d.html]));
    expect(text.cookies).toContain("sets <strong>no cookies for visitors</strong>");
    expect(text.privacy).toContain("Cloudflare Web Analytics");
    expect(text.privacy).toContain("Microsoft Bookings");
    expect(text.privacy).toContain("mailto:privacy@ignova.co.uk");
    expect(text.privacy).toContain("hello@ignova.co.uk");
    // The booking asks for the trial sign-up's details plus the topic (DEC-392).
    for (const detail of ["its sector and its size", "your department and job title", "what you would like to discuss"]) expect(text.privacy).toContain(detail);
  });

  it("writes dates in full", () => {
    expect(longDate("2026-12-02")).toBe("2 December 2026");
  });
});
