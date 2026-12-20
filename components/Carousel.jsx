"use client";
import { useRef, useState, useEffect } from "react";

// Horizontal carousel: swipe on phones, arrow buttons and scroll-snap on larger screens.
export default function Carousel({ children, label }) {
  const ref = useRef(null);
  const [edge, setEdge] = useState({ start: true, end: false });
  const update = () => {
    const el = ref.current;
    if (!el) return;
    setEdge({ start: el.scrollLeft < 4, end: el.scrollLeft + el.clientWidth >= el.scrollWidth - 4 });
  };
  useEffect(() => {
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, []);
  const go = (dir) => ref.current?.scrollBy({ left: dir * Math.max(240, ref.current.clientWidth * 0.8), behavior: "smooth" });
  return (
    <div className="car" role="region" aria-label={label}>
      <button type="button" className="car-btn prev" aria-label="Previous" onClick={() => go(-1)} disabled={edge.start}>‹</button>
      <ul className="addon-scroll" ref={ref} onScroll={update}>{children}</ul>
      <button type="button" className="car-btn next" aria-label="Next" onClick={() => go(1)} disabled={edge.end}>›</button>
    </div>
  );
}
