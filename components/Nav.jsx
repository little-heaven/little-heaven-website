"use client";
import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import Logo from "./Logo";

const links = [
  ["Packages", "/packages"], ["Add-ons", "/addons"], ["About", "/about"], ["FAQs", "/faq"], ["Contact", "/contact"],
];

export default function Nav() {
  const [open, setOpen] = useState(false);
  const path = usePathname();
  return (
    <header className="nav">
      <div className="promo">
        <span>4-day trial from ₹3,499 — try Little Heaven with no long-term commitment.</span>
        <Link href="/packages#trial">VIEW OFFER</Link>
      </div>
      <div className="nav-bar container">
        <Link href="/" aria-label="Little Heaven home"><Logo /></Link>
        <nav className={"menu" + (open ? " open" : "")} aria-label="Main">
          {links.map(([l, h]) => (
            <Link key={h} href={h} className={path === h ? "active" : ""} onClick={() => setOpen(false)}>{l}</Link>
          ))}
          <Link className="btn btn-sm" href="/contact#book" onClick={() => setOpen(false)}>BOOK A CALL</Link>
        </nav>
        <button className="burger" aria-label="Menu" aria-expanded={open} onClick={() => setOpen(!open)}>
          <span /><span /><span />
        </button>
      </div>
    </header>
  );
}
