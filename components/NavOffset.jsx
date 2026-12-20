"use client";
import { useEffect } from "react";

// Two jobs on service pages:
// 1. Publishes the live height of the sticky site header as --nav-h, so the sticky page tabs sit just below it.
// 2. Marks the tab of the section being read (aria-current), so the tab bar shows where you are.
export default function NavOffset() {
  useEffect(() => {
    const nav = document.querySelector("header.nav");
    const setH = () => nav && document.documentElement.style.setProperty("--nav-h", nav.getBoundingClientRect().height + "px");
    setH();
    const ro = nav ? new ResizeObserver(setH) : null;
    ro?.observe(nav);
    window.addEventListener("resize", setH);

    const links = [...document.querySelectorAll(".pdp-tabs a[href^='#']")];
    const pairs = links.map((a) => [a, document.getElementById(a.getAttribute("href").slice(1))]).filter(([, el]) => el);
    const onScroll = () => {
      const line = (nav ? nav.getBoundingClientRect().height : 0) + 120;
      let cur = pairs[0]?.[0];
      for (const [a, el] of pairs) if (el.getBoundingClientRect().top <= line) cur = a;
      pairs.forEach(([a]) => (a === cur ? a.setAttribute("aria-current", "true") : a.removeAttribute("aria-current")));
      const bar = cur?.closest("ul");
      if (bar && bar.scrollWidth > bar.clientWidth) bar.scrollTo({ left: cur.offsetLeft - 16, behavior: "smooth" });
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => { ro?.disconnect(); window.removeEventListener("resize", setH); window.removeEventListener("scroll", onScroll); };
  }, []);
  return null;
}
