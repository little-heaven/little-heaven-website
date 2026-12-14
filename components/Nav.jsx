"use client";
import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import Logo from "./Logo";
import { categories, BRAND } from "@/lib/data";

const links = [["About", "/about"], ["FAQs", "/faq"], ["Contact", "/contact"]];

export default function Nav() {
  const [open, setOpen] = useState(false);
  const path = usePathname();
  const close = () => setOpen(false);
  return (
    <header className="nav">
      <div className="promo">
        <span>{BRAND.tagline}</span>
        <Link href="/#services">EXPLORE SERVICES</Link>
      </div>
      <div className="nav-bar container">
        <Link href="/" aria-label="Little Heaven home"><Logo /></Link>
        <nav className={"menu" + (open ? " open" : "")} aria-label="Main">
          {links.map(([l, h]) => (
            <Link key={h} href={h} className={path === h ? "active" : ""} onClick={close}>{l}</Link>
          ))}
          <div className="mobile-only">
            {categories.map((c) => (
              <Link key={c.slug} href={`/services/${c.slug}`} onClick={close}>{c.title}</Link>
            ))}
          </div>
          <Link className="btn btn-sm" href="/contact#book" onClick={close}>BOOK / ENQUIRE</Link>
        </nav>
        <button className="burger" aria-label="Menu" aria-expanded={open} onClick={() => setOpen(!open)}>
          <span /><span /><span />
        </button>
      </div>
      <nav className="subnav" aria-label="Services">
        <div className="container">
          {categories.map((c) => (
            <Link key={c.slug} href={`/services/${c.slug}`} className={path === `/services/${c.slug}` ? "active" : ""}>{c.title}</Link>
          ))}
        </div>
      </nav>
    </header>
  );
}
