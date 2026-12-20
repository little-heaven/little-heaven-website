"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import Icon from "./Icon";
import { wa } from "@/lib/data";

// Sticky bottom navigation on every page.
// Desktop/tablet: icon-only WhatsApp and Enquire buttons stacked on the right edge.
// Phones: an app-style tab bar (Home, Packages, WhatsApp, Book) so the main actions are always one tap away.
export default function WhatsAppFloat() {
  const path = usePathname() || "/";
  const onHome = path === "/";
  const onPackages = path.startsWith("/packages");
  const onBook = path.startsWith("/book");
  return (
    <>
      <div className="sticky-bar" role="region" aria-label="Contact us">
        <a className="sb-btn sb-wa" target="_blank" rel="noopener" aria-label="Message us on WhatsApp"
          href={wa("Hi Little Heaven, I'd like to know more.")}>
          <Icon name="whatsapp" size={24} stroke={2} /><span className="sr">WhatsApp us</span>
        </a>
        <Link className="sb-btn sb-chat" href="/book" aria-label="Send an enquiry">
          <Icon name="chat" size={24} stroke={2} /><span className="sr">Enquire now</span>
        </Link>
      </div>
      <nav className="tabbar" aria-label="Main">
        <Link href="/" className={onHome ? "on" : ""} aria-current={onHome ? "page" : undefined}><span className="ti"><Icon name="home" size={22} stroke={1.9} /></span><span>Home</span></Link>
        <Link href="/packages" className={onPackages ? "on" : ""} aria-current={onPackages ? "page" : undefined}><span className="ti"><Icon name="grid" size={22} stroke={1.9} /></span><span>Packages</span></Link>
        <a href={wa("Hi Little Heaven, I'd like to know more.")} target="_blank" rel="noopener" className="tab-wa"><span className="ti"><Icon name="whatsapp" size={22} /></span><span>WhatsApp</span></a>
        <Link href="/book" className={"tab-book" + (onBook ? " on" : "")} aria-current={onBook ? "page" : undefined}><span className="ti"><Icon name="calendar" size={22} stroke={2} /></span><span>Book</span></Link>
      </nav>
    </>
  );
}
