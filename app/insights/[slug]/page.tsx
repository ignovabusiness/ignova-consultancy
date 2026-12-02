import type { Metadata } from "next";
import { articleTitle, TITLE_MAX } from "~/lib/seo";
import { notFound } from "next/navigation";
import { Close } from "~/components/close";
import { CardGrid } from "~/components/insights/article-card";
import { Avatar, Crumbs, JsonLd, ShareOnLinkedIn } from "~/components/insights/parts";
import { isPlaceholder } from "~/lib/authors";
import { categoryHref } from "~/lib/categories";
import { articleBySlug, articleHref, articles, closeFor, INSIGHTS_PATH, inSentence, NO_ARTICLES, lastChanged, longDate, relatedArticles } from "~/lib/insights";
import { articleImage, articleLd, entryFor, INSIGHTS_TITLE } from "~/lib/insights-pages";

export const dynamicParams = false;
/** One page per published article; with none yet, the stand-in (NO_ARTICLES), never listed anywhere. */
export function generateStaticParams() {
  const list = articles();
  return list.length ? list.map((a) => ({ slug: a.slug })) : [{ slug: NO_ARTICLES }];
}

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const a = articleBySlug((await params).slug);
  if (!a) return { title: "Not found", robots: { index: false, follow: false } };
  // DEC-392 item 7: the Founder's title stands; one over the limit is reported at build time, never refused.
  if (articleTitle(a.title).tooLong) console.warn(`Search engine title: "${articleTitle(a.title).full}" is longer than ${TITLE_MAX} characters (${a.slug}).`);
  const image = articleImage(a);
  return {
    title: a.title,
    description: a.summary,
    alternates: { canonical: articleHref(a) },
    openGraph: {
      type: "article",
      title: a.title,
      description: a.summary,
      url: articleHref(a),
      publishedTime: a.date,
      modifiedTime: lastChanged(a),
      section: a.category.name,
      tags: a.tags,
      images: [image],
    },
    twitter: { card: "summary_large_image", title: a.title, description: a.summary, images: [image.url] },
  };
}

/** An article (round 5): the title and summary, the byline, the picture, the text, the author, related articles. */
export default async function ArticlePage({ params }: Props) {
  const list = articles();
  const a = articleBySlug((await params).slug, list);
  if (!a) notFound();
  const close = closeFor(a.category);
  const related = relatedArticles(a, list);
  const sameCategory = related.length > 0 && related.every((r) => r.category.slug === a.category.slug);
  const bio = [a.author.experience, a.author.bio].filter((s) => s && !isPlaceholder(s)).join(" ");
  return (
    <main id="main">
      <JsonLd data={articleLd(a)} />
      <article className="wrap article">
        <header className="article-head">
          <Crumbs trail={[{ href: INSIGHTS_PATH, label: INSIGHTS_TITLE }, { href: categoryHref(a.category), label: a.category.name }]} />
          <h1>{a.title}</h1>
          <p className="lede">{a.summary}</p>
          <div className="byline">
            <Avatar author={a.author} />
            <p className="small">
              <b>{a.author.name}</b>
              <span className="muted">
                {a.author.role ? `${a.author.role} · ` : ""}
                <time dateTime={a.date}>{longDate(a.date)}</time> · {a.minutes} min read
                {a.updated && a.updated > a.date && (
                  <>
                    {" "}
                    · Updated <time dateTime={a.updated}>{longDate(a.updated)}</time>
                  </>
                )}
              </span>
            </p>
            <ShareOnLinkedIn path={articleHref(a)} />
          </div>
        </header>
        {a.image && (
          // eslint-disable-next-line @next/next/no-img-element -- a static export serves the picture as it is
          <img className="article-img" src={a.image} alt={a.imageAlt} width={1200} height={627} fetchPriority="high" />
        )}
        <div className="prose article-body" dangerouslySetInnerHTML={{ __html: a.html }} />
        <aside className="card author-card" aria-label="About the author">
          <Avatar author={a.author} size="large" />
          <div>
            <p className="name">{a.author.name}</p>
            {a.author.role && <p className="small muted">{a.author.role}</p>}
            {bio && <p className="small muted">{bio}</p>}
          </div>
        </aside>
        <ShareOnLinkedIn path={articleHref(a)} />
      </article>
      {related.length > 0 && (
        <section className="band grey" aria-labelledby="related">
          <div className="wrap">
            <div className="band-head">
              <p className="eyebrow">Related articles</p>
              <h2 id="related">{sameCategory ? `More on ${inSentence(a.category.name)}` : "More from Ignova Insights"}</h2>
            </div>
            <CardGrid entries={related.map(entryFor)} />
          </div>
        </section>
      )}
      <Close title={close.title} text={close.text} writeToUs={false} />
    </main>
  );
}
