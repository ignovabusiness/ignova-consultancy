import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { legalDoc, legalDocs, longDate } from "~/lib/legal";

export const dynamicParams = false;
export const generateStaticParams = () => legalDocs().map((d) => ({ doc: d.slug }));

type Props = { params: Promise<{ doc: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const doc = legalDoc((await params).doc);
  if (!doc) return {};
  return { title: doc.title, description: doc.description, alternates: { canonical: `/${doc.slug}/` } };
}

/** A legal or policy page, from its Markdown file, with the "Draft for legal review" marker until the lawyer step. */
export default async function LegalPage({ params }: Props) {
  const doc = legalDoc((await params).doc);
  if (!doc) notFound();
  return (
    <main id="main">
      <article className="wrap text-page">
        <p className="eyebrow">Legal</p>
        <h1>{doc.title}</h1>
        {doc.draftForReview && <p className="draft-marker">Draft for legal review</p>}
        {doc.updated && <p className="small muted">Last updated {longDate(doc.updated)}</p>}
        <div className="prose" dangerouslySetInnerHTML={{ __html: doc.html }} />
      </article>
    </main>
  );
}
