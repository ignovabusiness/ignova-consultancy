import { describe, expect, it } from "vitest";
import { fileFor, readVars } from "./serve.mjs";

describe("the local server", () => {
  it("never serves a path outside out/", () => {
    expect(fileFor("/../package.json")).toBeNull();
    expect(fileFor("/%2e%2e/package.json")).toBeNull();
  });

  it("reads .dev.vars lines, ignoring comments", () => {
    expect(readVars("# note\nSITE_ORIGIN=http://localhost:8788\nGITHUB_CLIENT_ID= Iv23x \n")).toEqual({ SITE_ORIGIN: "http://localhost:8788", GITHUB_CLIENT_ID: "Iv23x" });
  });
});
