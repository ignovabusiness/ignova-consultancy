import Link from "next/link";
import type { SearchEntry } from "~/lib/search";

/**
 * An article's card: the picture (its own, or its generated preview), the category, the title, the date and the
 * reading time. The featured card is wider and adds the summary. Used by the server pages and by the search results.
 */
export function ArticleCard({ entry, featured = false, byline }: { entry: SearchEntry; featured?: boolean; byline?: string }) {
  return (
    <article className={featured ? "card art featured" : "card art"}>
      {/* eslint-disable-next-line @next/next/no-img-element -- a static export serves the picture as it is */}
      <img className="art-img" src={entry.image} alt={entry.imageAlt} width={1200} height={627} loading="lazy" />
      <div className="art-text">
        <p className="art-cat">{entry.category}</p>
        {featured ? (
          <h2 className="art-title">
            <Link href={entry.href}>{entry.title}</Link>
          </h2>
        ) : (
          <h3 className="art-title">
            <Link href={entry.href}>{entry.title}</Link>
          </h3>
        )}
        {featured && <p className="lede">{entry.summary}</p>}
        <p className="small muted">
          {byline ? `${byline} · ` : ""}
          <time dateTime={entry.date}>{entry.dateText}</time> · {entry.minutes} min read
        </p>
      </div>
    </article>
  );
}

export function CardGrid({ entries }: { entries: SearchEntry[] }) {
  return (
    <ul className="cards three art-grid" role="list">
      {entries.map((e) => (
        <li key={e.href}>
          <ArticleCard entry={e} />
        </li>
      ))}
    </ul>
  );
}
