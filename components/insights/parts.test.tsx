import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { AUTHORS, CATEGORIES } from "~/lib/insights.test-helpers";
import type { SearchEntry } from "~/lib/search";
import { ArticleCard, CardGrid } from "./article-card";
import { Avatar, CategoryChips, Crumbs, EmptyState, JsonLd, ShareOnLinkedIn } from "./parts";

const ENTRY: SearchEntry = {
  href: "/insights/a/",
  title: "A title",
  summary: "A summary",
  category: "ITSM consultancy",
  categoryHref: "/insights/category/itsm-consultancy/",
  date: "2026-11-01",
  dateText: "1 November 2026",
  minutes: 4,
  image: "/insights/og/a.png",
  imageAlt: "",
  tags: [],
};

// Outside a build, next/link drops the trailing "/" that next.config's trailingSlash puts back; the built pages are
// checked with it in place (npm run build).
describe("the Insights parts", () => {
  it("draw a card with its picture, category, linked title, date and reading time", () => {
    const html = renderToStaticMarkup(<ArticleCard entry={ENTRY} />);
    expect(html).toContain('<img class="art-img" src="/insights/og/a.png" alt=""');
    expect(html).toContain("ITSM consultancy");
    expect(html).toContain('<h3 class="art-title"><a href="/insights/a">A title</a></h3>');
    expect(html).toContain('<time dateTime="2026-11-01">1 November 2026</time> · 4 min read');
    expect(html).not.toContain("A summary");
    const featured = renderToStaticMarkup(<ArticleCard entry={ENTRY} featured byline="[Founder's name]" />);
    expect(featured).toContain("<h2");
    expect(featured).toContain("A summary");
    expect(renderToStaticMarkup(<CardGrid entries={[ENTRY, { ...ENTRY, href: "/insights/b/" }]} />).match(/<li>/g)).toHaveLength(2);
  });

  it("mark the current category, or All", () => {
    const all = renderToStaticMarkup(<CategoryChips list={CATEGORIES} />);
    expect(all).toContain('<a class="chip on" aria-current="page" href="/insights">All</a>');
    const one = renderToStaticMarkup(<CategoryChips list={CATEGORIES} current="joiners-movers-leavers" />);
    expect(one).toContain('<a class="chip on" aria-current="page" href="/insights/category/joiners-movers-leavers">Joiners, movers, leavers and returns</a>');
    expect(one).toContain('<a class="chip" href="/insights">All</a>');
  });

  it("say plainly when there is nothing yet", () => {
    const html = renderToStaticMarkup(<EmptyState title="No articles yet">Nothing here.</EmptyState>);
    expect(html).toContain('role="status"');
    expect(html).toContain("<h2>No articles yet</h2>");
  });

  it("show initials, or '?' for a placeholder name, when there is no photo", () => {
    expect(renderToStaticMarkup(<Avatar author={AUTHORS[0]!} />)).toContain(">?</span>");
    expect(renderToStaticMarkup(<Avatar author={{ ...AUTHORS[1]!, photo: "" }} />)).toContain(">TW</span>");
    expect(renderToStaticMarkup(<Avatar author={AUTHORS[1]!} size="large" />)).toContain('src="/authors/w.png" alt="Test Writer" width="64"');
  });

  it("share on LinkedIn by a plain link to LinkedIn's share page, with the address encoded", () => {
    const html = renderToStaticMarkup(<ShareOnLinkedIn path="/insights/a/" />);
    expect(html).toMatch(/href="https:\/\/www\.linkedin\.com\/sharing\/share-offsite\/\?url=https%3A%2F%2F[^"]+%2Finsights%2Fa%2F" rel="noreferrer"/);
    expect(html).not.toContain("<script");
  });

  it("link every breadcrumb step but the current page", () => {
    const html = renderToStaticMarkup(<Crumbs trail={[{ href: "/insights/", label: "Ignova Insights" }, { label: "Category" }]} />);
    expect(html).toContain('<a class="link" href="/insights">Ignova Insights</a>');
    expect(html).toContain('<span aria-current="page">Category</span>');
  });

  it("keep structured data inside its script, whatever an article says", () => {
    const html = renderToStaticMarkup(<JsonLd data={{ headline: "</script><script>alert(1)</script>" }} />);
    expect(html).not.toContain("</script><script>");
    expect(html).toContain("\\u003c/script>");
  });
});
