import { describe, expect, it } from "vitest";
import { crossings, leaves, specifiersIn } from "./check-separation.mjs";

describe("the folder stands alone (DEC-390)", () => {
  it("finds the specifiers of imports, requires, CSS and extends", () => {
    const code = `import a from "../a";\nexport { b } from "./b";\nconst c = await import("../../src/c");\nrequire("x");\n@import "../../site/x.css";\nbackground: url("../../public/brand/x.png");\n"extends": "../tsconfig.json"`;
    expect(specifiersIn(code)).toEqual(["../a", "./b", "../../src/c", "x", "../../site/x.css", "../../public/brand/x.png", "../tsconfig.json"]);
  });

  it("refuses paths that leave the folder, the platform's aliases and absolute file paths", () => {
    expect(leaves("app/page.tsx", "../../src/lib/x")).toBe("a path outside the folder");
    expect(leaves("app/page.tsx", "../lib/x")).toBeNull();
    expect(leaves("next.config.ts", "../site/next.config")).toBe("a path outside the folder");
    expect(leaves("app/page.tsx", "@/lib/x")).toBe("the platform's path alias");
    expect(leaves("app/page.tsx", "@site/lib/x")).toBe("the platform's path alias");
    expect(leaves("app/page.tsx", "@admin/lib/x")).toBe("the platform's path alias");
    expect(leaves("app/page.tsx", "/home/ignova/ignova-platform/src/x")).toBe("an absolute file path");
  });

  it("allows packages, its own alias and page addresses", () => {
    expect(leaves("app/page.tsx", "next/link")).toBeNull();
    expect(leaves("app/page.tsx", "~/lib/x")).toBeNull();
    expect(leaves("app/site.css", "/brand/ignova-logo-web.png")).toBeNull();
    expect(leaves("app/page.tsx", "@types/node")).toBeNull();
  });

  it("finds no crossing in the folder today", () => {
    expect(crossings()).toEqual([]);
  });
});
