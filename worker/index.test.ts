import { describe, expect, it, vi } from "vitest";
import { route, type Env } from "./index";

/** Plan B (DEC-406): the Worker sends only the editor's sign-in to code; every other address is a static file. */
function env(settings: Partial<Env> = {}) {
  const assets = vi.fn(async () => new Response("static", { status: 200 }));
  return { env: { ASSETS: { fetch: assets }, ...settings } as Env, assets };
}

describe("the Worker (plan B, DEC-406)", () => {
  it("starts the editor's sign-in at /api/decap/auth, and refuses with 500 when its settings are missing", async () => {
    const { env: e, assets } = env();
    const res = await route(new Request("https://ignova.co.uk/api/decap/auth"), e);
    expect(res.status).toBe(500);
    expect(assets).not.toHaveBeenCalled();
  });

  it("with its settings, sends the editor to GitHub with a state cookie", async () => {
    const { env: e } = env({ GITHUB_CLIENT_ID: "Iv1.abc", GITHUB_CLIENT_SECRET: "s", SITE_ORIGIN: "https://ignova.co.uk" });
    const res = await route(new Request("https://ignova.co.uk/api/decap/auth?provider=github"), e);
    expect(res.status).toBe(302);
    expect(res.headers.get("location")).toMatch(/^https:\/\/github\.com\/login\/oauth\/authorize\?/);
    expect(res.headers.get("set-cookie")).toMatch(/^__Host-decap_oauth=/);
  });

  it("answers the callback without a state cookie with a refusal, never a token", async () => {
    const { env: e } = env({ GITHUB_CLIENT_ID: "Iv1.abc", GITHUB_CLIENT_SECRET: "s", SITE_ORIGIN: "https://ignova.co.uk" });
    const res = await route(new Request("https://ignova.co.uk/api/decap/callback?code=c&state=s"), e);
    expect(await res.text()).not.toMatch(/"token"/);
  });

  it("refuses other methods, and any other /api/ address, without reaching the static files", async () => {
    const { env: e, assets } = env();
    expect((await route(new Request("https://ignova.co.uk/api/decap/auth", { method: "POST" }), e)).status).toBe(405);
    const other = await route(new Request("https://ignova.co.uk/api/anything"), e);
    expect(other.status).toBe(404);
    expect(other.headers.get("x-robots-tag")).toBe("noindex, nofollow");
    expect(assets).not.toHaveBeenCalled();
  });

  it("hands any other address to the static files", async () => {
    const { env: e, assets } = env();
    expect(await (await route(new Request("https://ignova.co.uk/about/"), e)).text()).toBe("static");
    expect(assets).toHaveBeenCalledOnce();
  });
});
