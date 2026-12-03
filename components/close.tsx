import Link from "next/link";
import { Plate, reveal, WipeHeading } from "./plates";

/**
 * The dark closing plate (DEC-402, as Home's close): a question, a line, the one filled button and, if asked for,
 * "Contact us". Styles: .page-close in app/pages.css.
 */
export function Close({ title, text, contactUs, writeToUs }: { title: string; text: string; contactUs?: boolean; /** The old name of contactUs, kept for the Insights pages until batch 3. */ writeToUs?: boolean }) {
  const showContact = contactUs ?? writeToUs ?? true;
  return (
    <Plate theme="dark" className="end page-close">
      <div className="wrap close">
        <WipeHeading>{title}</WipeHeading>
        <p className="lede" {...reveal()}>
          {text}
        </p>
        <div className="actions">
          <Link className="btn primary big" href="/book/" data-forward>
            Book a free consultation
          </Link>
          {showContact && (
            <Link className="btn secondary big on-dark" href="/contact/">
              Contact us
            </Link>
          )}
        </div>
      </div>
    </Plate>
  );
}
