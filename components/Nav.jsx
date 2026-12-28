"use client";
import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import Logo from "./Logo";
import Icon from "./Icon";
import { BRAND, OPEN_CITY } from "@/lib/data";
import { AUDIENCES, NAV_LABEL, servicesFor, applyCatalogue } from "@/lib/audience";
import CarePanel from "./CarePanel";

// Sub-header: one button per family group (Baby Care, Mom Care, Baby & Mom), each opening a
// mega-menu of its services with a photo and a short description, then the Journal.
export default function Nav({ catalogue }) {
  applyCatalogue(catalogue); // same data the server rendered with, so the menus match after hydration
  const path = usePathname();
  const onJournal = path.startsWith("/blog");
  return (
    <header className="nav">
      <div className="promo">
        <div className="container promo-in">
          <span className="promo-loc"><Icon name="pin" size={14} stroke={2} />{OPEN_CITY}<i className="dotsep" />All services open</span>
          <span className="promo-msg">{BRAND.tagline} <Link href="/#for-families">FIND A SERVICE</Link></span>
        </div>
      </div>
      <div className="nav-bar container">
        <Link href="/" aria-label="Little Heaven home"><Logo /></Link>
        <div className="nav-right">
          <span className="loc-pill" title="All services are open here">
            <Icon name="pin" size={18} stroke={2} />
            <span><b>Bengaluru</b><b className="st">, Karnataka</b></span>
          </span>
          <Link className="btn btn-sm nav-book" href="/book">BOOK NOW</Link>
        </div>
      </div>
      <nav className="subbar" aria-label="Main sections">
        <div className="container subbar-in">
          <Link href="/packages" className="sub-item sub-packages">Packages</Link>
          {AUDIENCES.map((a) => <MegaMenu key={a.slug} audience={a} />)}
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
  const packages = items.filter((s) => s.kind === "package");
  // Only real extras: anything already inside this group's packages is left out.
  const covered = new Set(packages.flatMap((p) => p.coversAddons || []));
  const addons = items.filter((s) => s.kind !== "package" && !covered.has(s.slug));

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
      <button type="button" className={"sub-item" + (open ? " open" : "")} aria-expanded={open} aria-haspopup="true" onClick={() => setOpen(!open)}>
        <span>{NAV_LABEL[audience.slug]}</span><Icon name="chev" size={16} stroke={2.4} />
      </button>
      {open && (
        <div className="sub-mega">
          <CarePanel audience={audience} packages={packages} addons={addons} />
        </div>
      )}
    </div>
  );
}
