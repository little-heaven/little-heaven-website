"use client";
import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import Logo from "./Logo";
import Icon from "./Icon";
import Illo from "./Illo";
import { categories, BRAND, OPEN_CITY, wa } from "@/lib/data";

export default function Nav() {
  const path = usePathname();
  const [open, setOpen] = useState(false);
  useEffect(() => { setOpen(false); }, [path]);
  const current = categories.find((c) => path === `/services/${c.slug}`)?.title || (path.startsWith("/blog") ? "Journal" : null);
  return (
    <header className="nav">
      <div className="promo">
        <div className="container promo-in">
          <span className="promo-loc"><Icon name="pin" size={14} stroke={2} />{OPEN_CITY}<i className="dotsep" />All services open</span>
          <span className="promo-msg">{BRAND.tagline} <Link href="/#services">EXPLORE SERVICES</Link></span>
        </div>
      </div>
      <div className="nav-bar container">
        <Link href="/" aria-label="Little Heaven home"><Logo /></Link>
        <div className="nav-right">
          <span className="loc-pill" title="All services are open here">
            <Icon name="pin" size={18} stroke={2} />
            <span><b>Bengaluru</b><b className="st">, Karnataka</b></span>
          </span>
          <a className="nav-wa" target="_blank" rel="noopener" aria-label="Message us on WhatsApp" href={wa("Hi Little Heaven, I'd like to know more.")}><Icon name="whatsapp" size={22} /></a>
          <Link className="btn btn-sm nav-book" href="/contact?mode=book#book">BOOK NOW</Link>
        </div>
      </div>
      <div className="m-browse">
        <button type="button" className={open ? "open" : ""} aria-expanded={open} aria-controls="m-panel" onClick={() => setOpen(!open)}>
          <Icon name="grid" size={18} stroke={2} />
          <span>{current ? <>Browsing: <b>{current}</b></> : "Browse our services"}</span>
          <Icon name="chev" size={18} stroke={2.2} />
        </button>
        {open && (
          <div className="m-panel" id="m-panel">
            <Link href="/#services" className="all">All services</Link>
            {categories.map((c) => (
              <Link key={c.slug} href={`/services/${c.slug}`} className={path === `/services/${c.slug}` ? "on" : ""}>{c.title}</Link>
            ))}
            <Link href="/blog" className={path.startsWith("/blog") ? "on" : ""}>Journal</Link>
          </div>
        )}
      </div>
      <nav className="subnav" aria-label="Services">
        <div className="container">
          {categories.map((c) => (
            <Link key={c.slug} href={`/services/${c.slug}`} className={path === `/services/${c.slug}` ? "active" : ""}><span className="chip-ico"><Illo name={c.slug} size={24} /></span><span className="chip-t">{c.title}</span></Link>
          ))}
          <Link href="/blog" className={path.startsWith("/blog") ? "active" : ""}><span className="chip-ico"><Icon name="book" size={18} stroke={2} /></span><span className="chip-t">Journal</span></Link>
        </div>
      </nav>
    </header>
  );
}
