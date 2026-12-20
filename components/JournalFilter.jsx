"use client";
import { useEffect, useRef, useState } from "react";

// Medium-style Journal: a topic tab bar above a single-column feed, with a sidebar (topics, care links).
// The post rows are rendered on the server and passed in as children; this component only shows or hides them
// (each row carries data-topic and data-search).
export default function JournalFilter({ topics, counts, total, aside, children }) {
  const [topic, setTopic] = useState("all");
  const [shown, setShown] = useState(total);
  const box = useRef(null);

  useEffect(() => {
    let n = 0;
    box.current?.querySelectorAll("[data-post]").forEach((el) => {
      const ok = topic === "all" || el.dataset.topic === topic;
      el.hidden = !ok;
      if (ok) n++;
    });
    setShown(n);
  }, [topic]);

  return (
    <div className="jm">
      <div className="jm-main">
        <div className="jm-tabs" role="tablist" aria-label="Journal topics">
          <button type="button" role="tab" aria-selected={topic === "all"} className={topic === "all" ? "on" : ""} onClick={() => setTopic("all")}>All</button>
          {topics.map(([k, t]) => (
            <button key={k} type="button" role="tab" aria-selected={topic === k} className={topic === k ? "on" : ""} onClick={() => setTopic(k)}>{t.title}</button>
          ))}
        </div>
        <div ref={box} className="jm-feed">
          {children}
          {shown === 0 && <p className="jm-empty">No articles in this topic yet. New posts are added regularly.</p>}
        </div>
      </div>

      <aside className="jm-aside">
        <h3>Discover more topics</h3>
        <div className="jm-topics">
          {topics.map(([k, t]) => (
            <button key={k} type="button" className={topic === k ? "on" : ""} onClick={() => setTopic(topic === k ? "all" : k)}>{t.title}<span>{counts[k] || 0}</span></button>
          ))}
        </div>
        {aside}
      </aside>
    </div>
  );
}
