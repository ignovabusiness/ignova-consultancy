import { readdirSync, readFileSync } from "node:fs";
import path from "node:path";
import { splitFrontmatter } from "./frontmatter";
import { markdownToHtml } from "./markdown";

/**
 * The legal and policy pages (content/legal/<slug>.md, served at /<slug>/). Each carries "Draft for legal review"
 * while draft_for_review is true; the lawyer step (the Founder's action) sets it to false.
 */
export type LegalDoc = { slug: string; title: string; description: string; draftForReview: boolean; updated: string; html: string };

const DIR = path.join(process.cwd(), "content", "legal");

export function legalDocs(dir = DIR): LegalDoc[] {
  return readdirSync(dir)
    .filter((f) => f.endsWith(".md"))
    .map((f) => {
      const { data, body } = splitFrontmatter(readFileSync(path.join(dir, f), "utf8"));
      if (typeof data.title !== "string") throw new Error(`The legal page ${f} has no title.`);
      const updated = data.updated instanceof Date ? data.updated.toISOString().slice(0, 10) : String(data.updated ?? "");
      return {
        slug: f.replace(/\.md$/, ""),
        title: data.title,
        description: typeof data.description === "string" ? data.description : "",
        draftForReview: data.draft_for_review !== false,
        updated,
        html: markdownToHtml(body),
      };
    });
}

export const legalDoc = (slug: string) => legalDocs().find((d) => d.slug === slug);

/** A date as people read it in the UK: "2 December 2026". */
export const longDate = (iso: string) => new Date(`${iso}T12:00:00Z`).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });
