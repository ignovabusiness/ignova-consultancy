import { describe, expect, it } from "vitest";
import { pageProgress, SCROLLED_AT } from "./scroll";

describe("the reading line", () => {
  it("runs from 0 at the top to 1 at the foot", () => {
    expect(pageProgress(0, 3000, 1000)).toBe(0);
    expect(pageProgress(1000, 3000, 1000)).toBe(0.5);
    expect(pageProgress(2000, 3000, 1000)).toBe(1);
  });
  it("stays between 0 and 1 when the page overscrolls", () => {
    expect(pageProgress(-40, 3000, 1000)).toBe(0);
    expect(pageProgress(2100, 3000, 1000)).toBe(1);
  });
  it("is full on a page that does not scroll", () => {
    expect(pageProgress(0, 800, 1000)).toBe(1);
  });
  it("turns the header compact after a small scroll", () => {
    expect(SCROLLED_AT).toBe(32);
  });
});
