"use client";
import { Children, useState } from "react";

// Tabs for the three care groups. Each child is one pre-rendered panel (same order as `tabs`); only the active one shows.
export default function CareExplorer({ tabs, children }) {
  const [i, setI] = useState(0);
  const panels = Children.toArray(children);
  const onKey = (e) => {
    if (e.key === "ArrowRight") setI((i + 1) % tabs.length);
    else if (e.key === "ArrowLeft") setI((i - 1 + tabs.length) % tabs.length);
    else return;
    e.preventDefault();
  };
  return (
    <div className="cx" data-i={i}>
      <p className="cx-hint">Tap one to see its packages and add-ons.</p>
      <div className="cx-tabs" role="tablist" aria-label="Care groups" onKeyDown={onKey}>
        {tabs.map((t, n) => (
          <button key={t.slug} type="button" role="tab" id={`cx-t-${t.slug}`} aria-selected={i === n} aria-controls={`cx-p-${t.slug}`} tabIndex={i === n ? 0 : -1} className={i === n ? "on" : ""} onClick={() => setI(n)}>
            <span className="cx-tt">{t.title}</span>
            {t.sub && <small>{t.sub}</small>}
          </button>
        ))}
      </div>
      <div className="cx-panel" role="tabpanel" id={`cx-p-${tabs[i].slug}`} aria-labelledby={`cx-t-${tabs[i].slug}`}><p className="cx-intro">{tabs[i].sub}</p>{panels[i]}</div>
    </div>
  );
}
