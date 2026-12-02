import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Close } from "~/components/close";
import { CardGrid } from "~/components/insights/article-card";
import { CategoryChips, Crumbs, EmptyState, JsonLd } from "~/components/insights/parts";
import { categories, categoryHref } from "~/lib/categories";
import { articles, closeFor, inCategory, INSIGHTS_PATH, inSentence, ogImagePath, OG_SIZE } from "~/lib/insights";
import { categoryLd, entryFor, INSIGHTS_TITLE } from "~/lib/insights-pages";

export const dynamicParams = false;
export const generateStaticParams = () => categories().map((c) => ({ slug: c.slug }));

type Props = { params: Promise<{ slug: string }> };
const find = (slug: string) => categories().find((c) => c.slug === slug);

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const c = find((await params).slug);
  if (!c) return {};
  const title = `${c.name}: ${INSIGHTS_TITLE}`;
  const description = c.description || `Ignova Insights articles on ${inSentence(c.name)}.`;
  return {
    title,
    description,
    alternates: { canonical: categoryHref(c) },
    openGraph: { title, description, url: categoryHref(c), images: [{ url: ogImagePath(`category-${c.slug}`), alt: title, ...OG_SIZE }] },
  };
}

/** A category's page (round 5): its articles, newest first, or a plain empty state. */
export default async function CategoryPage({ params }: Props) {
  const all = categories();
  const { slug } = await params;
  const c = all.find((x) => x.slug === slug);
  if (!c) notFound();
  const list = inCategory(articles(), c);
  const close = closeFor();
  return (
    <main id="main">
      <JsonLd data={categoryLd(c, list)} />
      <section className="wrap hero insights-hero">
        <div className="copy">
          <Crumbs trail={[{ href: INSIGHTS_PATH, label: INSIGHTS_TITLE }, { label: "Category" }]} />
          <h1>{c.name}</h1>
          {c.description && <p className="lede">{c.description}</p>}
        </div>
      </section>
      <div className="wrap search-head">
        <CategoryChips list={all} current={c.slug} />
      </div>
      <section className="band grey">
        <div className="wrap insights-list">
          {list.length ? (
            <>
              <CardGrid entries={list.map(entryFor)} />
              <p className="small muted">{list.length === 1 ? "1 article in this category." : `${list.length} articles in this category.`}</p>
            </>
          ) : (
            <EmptyState
              title="No articles in this category yet"
              action={
                <Link className="btn secondary" href={INSIGHTS_PATH}>
                  All articles
                </Link>
              }
            >
              Articles on {inSentence(c.name)} will appear here. In the meantime, the other categories are above, and a free consultation is the
              quickest way to an answer.
            </EmptyState>
          )}
        </div>
      </section>
      <Close title={close.title} text={close.text} writeToUs={false} />
    </main>
  );
}
