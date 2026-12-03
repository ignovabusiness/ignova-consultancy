import Link from "next/link";

/** The dark closing band: a question, a line, the one filled button and, if asked for, "Write to us". */
export function Close({ title, text, writeToUs = true }: { title: string; text: string; writeToUs?: boolean }) {
  return (
    <section className="band dark">
      <div className="wrap close">
        <h2>{title}</h2>
        <p className="lede">{text}</p>
        <div className="actions">
          <Link className="btn primary big" href="/book/" data-forward>
            Book a free consultation
          </Link>
          {writeToUs && (
            <Link className="btn secondary big on-dark" href="/contact/">
              Write to us
            </Link>
          )}
        </div>
      </div>
    </section>
  );
}
