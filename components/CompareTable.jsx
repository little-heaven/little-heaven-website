import Icon from "./Icon";
import { PlanButton } from "./BookForm";

// Tick or cross (or text) cell, used by the service comparison and the package comparison.
export function Mark({ v }) {
  if (v === true) return <span className="mk yes" role="img" aria-label="Yes"><Icon name="check" size={16} stroke={3} /></span>;
  if (v === false) return <span className="mk no" role="img" aria-label="No"><svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3.2" strokeLinecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" /></svg></span>;
  return <span className="mk-txt">{v}</span>;
}

// Little Heaven vs a typical clinic. rows: [{ feature, littleHeaven, clinic }]
export default function CompareTable({ rows, plan }) {
  const score = rows.filter((r) => r.littleHeaven).length;
  return (
    <div className="cmp-card">
      <table className="cmp3">
        <thead>
          <tr>
            <th scope="col" className="c-feat"><span className="sr">Feature</span></th>
            <th scope="col" className="c-lh"><span className="c-flag">Our care</span><b>Little Heaven</b><small>{score} of {rows.length} included</small></th>
            <th scope="col" className="c-other"><b>Typical clinic</b><small>Usually</small></th>
          </tr>
        </thead>
        <tbody>
          {rows.map((r) => (
            <tr key={r.feature}>
              <th scope="row" className="c-feat">{r.feature}</th>
              <td className="c-lh"><Mark v={r.littleHeaven} /></td>
              <td className="c-other"><Mark v={r.clinic} /></td>
            </tr>
          ))}
        </tbody>
        <tfoot>
          <tr>
            <td className="c-feat"></td>
            <td className="c-lh">{plan && <PlanButton plan={plan} mode="enquire" className="btn btn-sm">ENQUIRE NOW</PlanButton>}</td>
            <td className="c-other"></td>
          </tr>
        </tfoot>
      </table>
    </div>
  );
}

// Packages side by side. packages: [{ slug, title }], rows: [[label, ...values]]
// Desktop shows a table. Phones show one card per package instead, so nothing scrolls sideways.
export function PackageTable({ packages, rows }) {
  const feats = rows.slice(1);
  return (
    <>
      <div className="cmp-card pk-table">
        <table className="cmp3 pk">
          <thead>
            <tr>
              <th scope="col" className="c-feat"><span className="sr">Feature</span></th>
              {packages.map((p, i) => (
                <th key={p.slug} scope="col" className={i === 0 ? "c-lh" : "c-pk"}><b><a href={`/guide/${p.slug}`}>{p.title}</a></b><small>{rows[0]?.[i + 1]}</small></th>
              ))}
            </tr>
          </thead>
          <tbody>
            {feats.map(([label, ...vals]) => (
              <tr key={label}>
                <th scope="row" className="c-feat">{label}</th>
                {vals.map((v, i) => <td key={i} className={i === 0 ? "c-lh" : "c-pk"}><Mark v={v} /></td>)}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="pk-cards">
        {packages.map((p, i) => (
          <article key={p.slug} className={"pk-card" + (i === 0 ? " first" : "")}>
            <header><a href={`/guide/${p.slug}`}><b>{p.title}</b></a><small>{rows[0]?.[i + 1]}</small></header>
            <ul>
              {feats.map(([label, ...vals]) => (
                <li key={label} className={vals[i] === false ? "off" : ""}><Mark v={vals[i]} /><span>{label}</span></li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </>
  );
}
