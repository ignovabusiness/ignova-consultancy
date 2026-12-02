import type { Metadata } from "next";
import Link from "next/link";
import { Close } from "~/components/close";
import { ArticleCard, CardGrid } from "~/components/insights/article-card";
import { InsightsSearch } from "~/components/insights/insights-search";
import { CategoryChips, EmptyState, JsonLd } from "~/components/insights/parts";
import { categories } from "~/lib/categories";
import { articles, closeFor, FEED_PATH, featuredArticle, INSIGHTS_PATH, ogImagePath, OG_SIZE, SEARCH_INDEX_PATH } from "~/lib/insights";
import { blogLd, entryFor, INSIGHTS_DESCRIPTION, INSIGHTS_TITLE } from "~/lib/insights-pages";

export const metadata: Metadata = {
  title: INSIGHTS_TITLE,
  description: INSIGHTS_DESCRIPTION,
  alternates: { canonical: INSIGHTS_PATH, types: { "application/rss+xml": [{ url: FEED_PATH, title: INSIGHTS_TITLE }] } },
  openGraph: { title: INSIGHTS_TITLE, description: INSIGHTS_DESCRIPTION, url: INSIGHTS_PATH, images: [{ url: ogImagePath("insights"), alt: INSIGHTS_TITLE, ...OG_SIZE }] },
};

/** The Insights list (round 5): the featured article, then every other, newest first; the search; the categories. */
export default function Insights() {
  const list = articles();
  const lead = featuredArticle(list);
  const rest = list.filter((a) => a !== lead);
  const close = closeFor();
  const cards = (
    <>
      {lead && (
        <div className="featured-wrap">
          <p className="eyebrow">Featured</p>
          <ArticleCard entry={entryFor(lead)} featured byline={lead.author.name} />
        </div>
      )}
      {rest.length > 0 && <CardGrid entries={rest.map(entryFor)} />}
    </>
  );
  return (
    <main id="main">
      <JsonLd data={blogLd(list)} />
      <section className="wrap hero insights-hero">
        <div className="copy">
          <p className="eyebrow">{INSIGHTS_TITLE}</p>
          <h1>Plain advice on IT service management, written to be used</h1>
          <p className="lede">
            Articles on processes, platforms, automation and leadership, with a particular interest in joiners, movers, leavers and equipment returns. Written by the
            Founder.
          </p>
        </div>
      </section>
      {list.length === 0 ? (
        <>
          <div className="wrap search-head">
            <CategoryChips list={categories()} />
          </div>
          <section className="band grey">
            <div className="wrap insights-list">
              <EmptyState
                title="No articles yet"
                action={
                  <Link className="btn secondary" href="/services/">
                    Explore our services
                  </Link>
                }
              >
                There are no articles yet. They will appear here when they are published. In the meantime, a free consultation is the quickest way to an answer.
              </EmptyState>
            </div>
          </section>
        </>
      ) : (
        <InsightsSearch indexPath={SEARCH_INDEX_PATH} chips={<CategoryChips list={categories()} />}>
          {cards}
          <p className="small muted feed">
            New articles by RSS:{" "}
            <a className="link" href={FEED_PATH}>
              the Ignova Insights feed
            </a>
            .
          </p>
        </InsightsSearch>
      )}
      <Close title={close.title} text={close.text} writeToUs={false} />
    </main>
  );
}
