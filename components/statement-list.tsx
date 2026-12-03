import type { ReactNode } from "react";
import { Label, reveal } from "./plates";

/**
 * A statement list (DEC-402): a label with the ember square (an h3, sentence case shown in capitals) over a list of
 * points, under a heavy rule. Put two in div.stmts.two or three in div.stmts.three. A point may carry a bold lead-in
 * (<b>Length:</b> 30 minutes). Styles: .stmt-list in app/pages.css.
 */
export function StatementList({ label, points, delayMs = 0 }: { label: string; points: readonly ReactNode[]; delayMs?: number }) {
  return (
    <div className="stmt-list" {...reveal(delayMs)}>
      <Label as="h3">{label}</Label>
      <ul>
        {points.map((p, i) => (
          <li key={i}>{p}</li>
        ))}
      </ul>
    </div>
  );
}
