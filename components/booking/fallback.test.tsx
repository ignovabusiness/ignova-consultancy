import { renderToStaticMarkup } from "react-dom/server";
import { afterEach, describe, expect, it, vi } from "vitest";

// The booking form's fallback (DEC-409). When the security check's script did not load at step 3, it says why (the
// Product Manager's wording); the buttons stay the same. The Bookings address is read when lib/site.ts loads, so each
// case loads the form afresh.
async function render(bookingUrl: string, cause?: "turnstile") {
  vi.resetModules();
  vi.stubEnv("NEXT_PUBLIC_BOOKING_URL", bookingUrl);
  const { FallbackBody } = await import("./booking");
  return renderToStaticMarkup(<FallbackBody cause={cause} />);
}
const text = (s: string) => s.replace(/<[^>]+>/g, " ").replace(/&#x27;/g, "'").replace(/\s+/g, " ").trim();
const buttons = (html: string) => [...html.matchAll(/<a [^>]*class="btn [^"]*"[^>]*>[^<]*<\/a>/g)].map((m) => m[0]);
const URL = "https://outlook.office.com/book/Example@example.test/";

afterEach(() => vi.unstubAllEnvs());

describe("the fallback after the security check fails to load", () => {
  it("with the Bookings address: says why, then both ways to book", async () => {
    const html = await render(URL, "turnstile");
    expect(text(html)).toBe(
      "The security check could not load in this browser, so the form cannot send your booking. This can happen when a privacy or ad blocker is switched on. You can book on Microsoft's page instead, or email hello@ignova.co.uk and we'll send you a time. Email us for a time Book on Microsoft's page",
    );
    expect(html).toContain('<p class="small" id="bookings-note">');
    expect(buttons(html)).toEqual([
      '<a class="btn primary" href="mailto:hello@ignova.co.uk">Email us for a time</a>',
      `<a class="btn secondary on-dark" href="${URL}" target="_blank" rel="noreferrer" aria-describedby="bookings-note">Book on Microsoft&#x27;s page</a>`,
    ]);
  });

  it("without it: says why, then email", async () => {
    const html = await render("", "turnstile");
    expect(text(html)).toBe(
      "The security check could not load in this browser, so the form cannot send your booking. This can happen when a privacy or ad blocker is switched on. Email hello@ignova.co.uk and we'll send you a time. Email us for a time",
    );
    expect(html).toContain('<a class="link" href="mailto:hello@ignova.co.uk">hello@ignova.co.uk</a>');
    expect(buttons(html)).toEqual(['<a class="btn primary" href="mailto:hello@ignova.co.uk">Email us for a time</a>']);
    expect(html).not.toContain("bookings-note");
  });
});

describe("the fallback for any other cause keeps today's words", () => {
  it("with the Bookings address", async () => {
    expect(text(await render(URL))).toBe(
      "Our online booking isn't available right now. Email hello@ignova.co.uk and we'll send you a time, or book on Microsoft's page (it opens on Microsoft Bookings, in a new tab). Email us for a time Book on Microsoft's page",
    );
  });
  it("without it", async () => {
    expect(text(await render(""))).toBe("Online booking opens soon. Until then, email hello@ignova.co.uk and we will send you a time. Email us for a time");
  });
});
