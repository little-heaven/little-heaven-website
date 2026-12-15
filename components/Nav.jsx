"use client";
import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import Logo from "./Logo";
import Icon from "./Icon";
import { categories, BRAND, OPEN_CITY } from "@/lib/data";

// Sub-header has three items: Services (dropdown of the service categories), Community and Journal.
export default function Nav() {
  const path = usePathname();
  const [open, setOpen] = useState(false);
  const box = useRef(null);
  useEffect(() => { setOpen(false); }, [path]);
  useEffect(() => {
    const away = (e) => { if (box.current && !box.current.contains(e.target)) setOpen(false); };
    const esc = (e) => { if (e.key === "Escape") setOpen(false); };
    document.addEventListener("click", away);
    document.addEventListener("keydown", esc);
    return () => { document.removeEventListener("click", away); document.removeEventListener("keydown", esc); };
  }, []);
  const services = categories.filter((c) => c.slug !== "community");
  const onCommunity = path === "/services/community";
  const onServices = path.startsWith("/services") && !onCommunity;
  const onJournal = path.startsWith("/blog");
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
          <Link className="btn btn-sm nav-book" href="/contact?mode=book#book">BOOK NOW</Link>
        </div>
      </div>
      <nav className="subbar" aria-label="Main sections">
        <div className="container subbar-in">
          <div className="sub-services" ref={box}>
            <button type="button" className={"sub-item" + (onServices ? " on" : "") + (open ? " open" : "")} aria-expanded={open} aria-haspopup="true" aria-controls="sub-panel" onClick={() => setOpen(!open)}>
              <span>Services</span><Icon name="chev" size={16} stroke={2.4} />
            </button>
            {open && (
              <div className="sub-panel" id="sub-panel">
                {services.map((c) => (
                  <Link key={c.slug} href={`/services/${c.slug}`} className={path === `/services/${c.slug}` ? "on" : ""}>{c.title}{c.slug === "products" && <em>Soon</em>}</Link>
                ))}
              </div>
            )}
          </div>
          <Link href="/services/community" className={"sub-item" + (onCommunity ? " on" : "")}>Community</Link>
          <Link href="/blog" className={"sub-item" + (onJournal ? " on" : "")}>Journal</Link>
        </div>
      </nav>
    </header>
  );
}
