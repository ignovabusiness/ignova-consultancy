import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { AREAS } from "~/lib/services";
import { Lifecycle } from "./lifecycle";

describe("Lifecycle picture", () => {
  it("uses the page's own words for each step (BUG-290)", () => {
    const words = [...renderToStaticMarkup(<Lifecycle />).matchAll(/<text[^>]*>([^<]+)<\/text>/g)].map((m) => m[1]);
    const jml = AREAS.find((a) => a.slug === "joiners-movers-leavers");
    expect(jml).toBeDefined();
    for (const o of jml!.offerings) {
      const tail = o.name.split(": ")[1].toLowerCase();
      expect(words).toContain(tail);
    }
  });
});
