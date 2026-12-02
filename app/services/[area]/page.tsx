import type { Metadata } from "next";
import { seoMetadata } from "~/lib/seo";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Close } from "~/components/close";
import { Lifecycle } from "~/components/lifecycle";
import { AREA_CONTENT, areaContent } from "~/lib/area-content";
import { areaBySlug } from "~/lib/services";

export const dynamicParams = false;
export const generateStaticParams = () => AREA_CONTENT.map((a) => ({ area: a.slug }));

type Props = { params: Promise<{ area: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const content = areaContent((await params).area);
  if (!content) return {};
  // The search engine title and description: lib/seo.ts (DEC-392 item 7); content.title stays the page's label.
  return seoMetadata(`/services/${content.slug}/`);
}

/**
 * An area page (one template for the three areas and the specialism): a hero with "On this page" links to the sections,
 * a section per offering with its two cards, any extra bands, and the close.
 */
export default async function AreaPage({ params }: Props) {
  const { area: slug } = await params;
  const content = areaContent(slug);
  const area = areaBySlug(slug);
  if (!content || !area) notFound();
  const name = (id: string) => area.offerings.find((o) => o.id === id)!.name;
  return (
    <main id="main">
      <section className={`wrap hero area ${content.visual ? "area-visual" : "aside"}`}>
        <div className="copy">
          <p className="eyebrow">{content.title}</p>
          <h1>{content.h1}</h1>
          <p className="lede">{content.lede}</p>
          <div className="actions">
            <Link className="btn primary" href="/book/" data-forward>
              Book a free consultation
            </Link>
          </div>
          <nav aria-labelledby="on-this-page">
            <p className="small muted" id="on-this-page" style={{ marginBottom: "0.5rem" }}>
              On this page
            </p>
            <div className="chips">
              {content.sections.map((s) => (
                <a className="chip" key={s.id} href={`#${s.id}`}>
                  {name(s.id)}
                </a>
              ))}
            </div>
          </nav>
        </div>
        {content.visual === "lifecycle" && (
          <div className="visual">
            <Lifecycle />
          </div>
        )}
      </section>

      {content.sections.map((s, i) => (
        <section className={`band${i % 2 === 0 ? " grey" : ""}`} id={s.id} key={s.id}>
          <div className="wrap split">
            <div className="copy">
              <p className="eyebrow">{content.title}</p>
              <h2>{name(s.id)}</h2>
              <p className="lede">{s.lede}</p>
              {s.chips && (
                <>
                  <h3 className="small" style={{ fontWeight: 600, marginTop: "0.5rem" }}>
                    {s.chips.label}
                  </h3>
                  <ul className="chips" style={{ listStyle: "none", margin: 0, padding: 0 }}>
                    {s.chips.items.map((c) => (
                      <li className="chip static" key={c}>
                        {c}
                      </li>
                    ))}
                  </ul>
                </>
              )}
            </div>
            <div className="cards two">
              {s.cards.map((c) => (
                <div className="card" key={c.title}>
                  <h3>{c.title}</h3>
                  <ul>
                    {c.points.map((p) => (
                      <li key={p}>{p}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>
      ))}

      {content.bands?.map((b) => (
        <section className="band" id={b.id} key={b.id}>
          <div className="wrap">
            <div className="band-head" style={b.steps ? undefined : { marginBottom: 0 }}>
              <p className="eyebrow">{b.eyebrow}</p>
              <h2>{b.title}</h2>
              {b.ledes.map((l) => (
                <p className="lede" key={l}>
                  {l}
                </p>
              ))}
            </div>
            {b.steps && (
              <div className="steps">
                {b.steps.map((st) => (
                  <div className="step" key={st.title}>
                    <h3>{st.title}</h3>
                    <p>{st.text}</p>
                  </div>
                ))}
              </div>
            )}
          </div>
        </section>
      ))}

      <Close title={content.close.title} text={content.close.text} />
    </main>
  );
}
