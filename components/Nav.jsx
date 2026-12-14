"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import Logo from "./Logo";
import Icon from "./Icon";
import { categories, BRAND, OPEN_CITY } from "@/lib/data";

export default function Nav() {
  const path = usePathname();
  return (
    <header className="nav">
      <div className="promo">
        <div className="container promo-in">
          <span className="promo-loc"><Icon name="pin" size={14} stroke={2} />{OPEN_CITY} · All services open</span>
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
          <Link className="btn btn-sm" href="/contact?mode=book#book">BOOK NOW</Link>
        </div>
      </div>
      <nav className="subnav" aria-label="Services">
        <div className="container">
          {categories.map((c) => (
            <Link key={c.slug} href={`/services/${c.slug}`} className={path === `/services/${c.slug}` ? "active" : ""}>{c.title}</Link>
          ))}
          <Link href="/blog" className={path.startsWith("/blog") ? "active" : ""}>Journal</Link>
        </div>
      </nav>
    </header>
  );
}
