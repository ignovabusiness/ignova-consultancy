/** Terms and their values as a definition list (DEC-402; the Services hub's "In short"). Styles: .kv in app/pages.css. */
export function KeyValueList({ items }: { items: readonly (readonly [string, string])[] }) {
  return (
    <dl className="kv">
      {items.map(([term, value]) => (
        <div key={term}>
          <dt>{term}</dt>
          <dd>{value}</dd>
        </div>
      ))}
    </dl>
  );
}
