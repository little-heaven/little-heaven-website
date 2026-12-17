"use client";
import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import Logo from "./Logo";
import Icon from "./Icon";
import { BRAND, OPEN_CITY } from "@/lib/data";
import { AUDIENCES, NAV_LABEL, servicesFor } from "@/lib/audience";
import ServiceArt from "./ServiceArt";

// Sub-header: one button per family group (Baby Care, Mom Care, Baby & Mom), each opening a
// mega-menu of its services with a photo and a short description, then Community and Journal.
export default function Nav() {
  const path = usePathname();
  const onCommunity = path === "/services/community";
  const onJournal = path.startsWith("/blog");
  return (
    <header className="nav">
      <div className="promo">
        <div className="container promo-in">
          <span className="promo-loc"><Icon name="pin" size={14} stroke={2} />{OPEN_CITY}<i className="dotsep" />All services open</span>
          <span className="promo-msg">{BRAND.tagline} <Link href="/#for-families">EXPLORE SERVICES</Link></span>
        </div>
      </div>
      <div className="nav-bar container">
        <Link href="/" aria-label="Little Heaven home"><Logo /></Link>
        <div className="nav-right">
          <span className="loc-pill" title="All services are open here">
            <Icon name="pin" size={18} stroke={2} />
            <span><b>Bengaluru</b><b className="st">, Karnataka</b></span>
          </span>
          <Link className="btn btn-sm nav-book" href="/contact?mode=book#book">BOOK NOW</Link>
        </div>
      </div>
      <nav className="subbar" aria-label="Main sections">
        <div className="container subbar-in">
          {AUDIENCES.map((a) => <MegaMenu key={a.slug} audience={a} />)}
          <Link href="/services/community" className={"sub-item" + (onCommunity ? " on" : "")}>Community</Link>
          <Link href="/blog" className={"sub-item" + (onJournal ? " on" : "")}>Journal</Link>
        </div>
      </nav>
    </header>
  );
}

function MegaMenu({ audience }) {
  const path = usePathname();
  const [open, setOpen] = useState(false);
  const box = useRef(null);
  const items = servicesFor(audience.slug);
  const active = path === `/for/${audience.slug}` || items.some((s) => path === `/guide/${s.slug}`);

  // Close on route change, outside click and Escape.
  useEffect(() => { setOpen(false); }, [path]);
  useEffect(() => {
    const away = (e) => { if (box.current && !box.current.contains(e.target)) setOpen(false); };
    const esc = (e) => { if (e.key === "Escape") setOpen(false); };
    document.addEventListener("click", away);
    document.addEventListener("keydown", esc);
    return () => { document.removeEventListener("click", away); document.removeEventListener("keydown", esc); };
  }, []);

  return (
    <div className="sub-services" ref={box}>
      <button type="button" className={"sub-item" + (active ? " on" : "") + (open ? " open" : "")} aria-expanded={open} aria-haspopup="true" onClick={() => setOpen(!open)}>
        <span>{NAV_LABEL[audience.slug]}</span><Icon name="chev" size={16} stroke={2.4} />
      </button>
      {open && (
        <div className="sub-mega">
          <div className="sm-head">
            <div>
              <b>{audience.heading}</b>
              <small>{audience.rule}</small>
            </div>
            <Link className="sm-all" href={`/for/${audience.slug}`}>See all for {audience.title} →</Link>
          </div>
          <div className="sm-grid">
            {items.map((s) => (
              <Link key={s.slug} href={`/guide/${s.slug}`} className="sm-card">
                <span className="sm-img"><ServiceArt slug={s.slug} size="sm" /></span>
                <span className="sm-txt">
                  <b>{s.title}{s.status === "soon" && <em>Soon</em>}</b>
                  <small>{s.short}</small>
                </span>
              </Link>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
