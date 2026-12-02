"use client";

import { useEffect, useRef, useState } from "react";
import { search, type SearchEntry } from "~/lib/search";
import { CardGrid } from "./article-card";

/**
 * The search box on the Insights list. The index is fetched once, on the first search, and filtered here in the
 * browser (no search service). The query is kept in the address (?q=), so a search can be shared or reloaded.
 * Without JavaScript the search cannot run (a static site has no server to filter on), so a note says so (BUG-289).
 */
export function InsightsSearch({ indexPath, chips, children }: { indexPath: string; chips: React.ReactNode; children: React.ReactNode }) {
  const [query, setQuery] = useState("");
  const [active, setActive] = useState("");
  const [results, setResults] = useState<SearchEntry[] | null>(null);
  const [failed, setFailed] = useState(false);
  const index = useRef<SearchEntry[] | null>(null);
  const input = useRef<HTMLInputElement>(null);

  async function run(q: string) {
    const trimmed = q.trim();
    setActive(trimmed);
    const url = new URL(window.location.href);
    if (trimmed) url.searchParams.set("q", trimmed);
    else url.searchParams.delete("q");
    window.history.replaceState(null, "", url);
    if (!trimmed) {
      setResults(null);
      return;
    }
    try {
      if (!index.current) {
        const response = await fetch(indexPath);
        if (!response.ok) throw new Error(String(response.status));
        index.current = (await response.json()) as SearchEntry[];
      }
      setFailed(false);
      setResults(search(index.current, trimmed));
    } catch {
      setFailed(true);
      setResults(null);
    }
  }

  // A search in the address (a shared link, or the form sent without JavaScript) runs once the page loads.
  useEffect(() => {
    const q = new URLSearchParams(window.location.search).get("q") ?? "";
    if (!q.trim()) return;
    // eslint-disable-next-line react-hooks/set-state-in-effect -- reading the address once, after the static page loads
    setQuery(q);
    void run(q);
    // eslint-disable-next-line react-hooks/exhaustive-deps -- once, on load
  }, []);

  function clear() {
    setQuery("");
    void run("");
    input.current?.focus();
  }

  return (
    <>
      <div className="wrap search-head">
        <form
          role="search"
          className="search"
          action="/insights/"
          onSubmit={(e) => {
            e.preventDefault();
            void run(query);
          }}
        >
          <label className="visually-hidden" htmlFor="insights-q">
            Search articles
          </label>
          <input ref={input} id="insights-q" name="q" type="search" placeholder="Search articles" value={query} onChange={(e) => setQuery(e.target.value)} maxLength={200} autoComplete="off" />
          <button type="submit" className="btn secondary">
            Search
          </button>
        </form>
        <noscript>
          <p className="small muted">The search needs JavaScript, which is switched off in this browser. Browse a category instead.</p>
        </noscript>
        {failed && (
          <p className="small muted" role="alert">
            The search could not load. Please try again, or browse a category.
          </p>
        )}
        {chips}
      </div>
      <section className="band grey">
        <div className="wrap insights-list">
          {results === null ? (
            children
          ) : (
            <div className="search-results">
              {results.length ? (
                <>
                  <p className="small muted" role="status">
                    {results.length === 1 ? "1 article matches" : `${results.length} articles match`} &ldquo;{active}&rdquo;.
                  </p>
                  <CardGrid entries={results} />
                </>
              ) : (
                <div className="empty-box" role="status">
                  <h2>No articles match &ldquo;{active}&rdquo;</h2>
                  <p className="muted">
                    Try fewer words, or browse a category above. The search looks at titles, summaries, categories and tags; it runs in your browser, with no service
                    behind it.
                  </p>
                </div>
              )}
              <button type="button" className="btn secondary clear" onClick={clear}>
                Clear the search
              </button>
            </div>
          )}
        </div>
      </section>
    </>
  );
}
