import Link from "next/link";
import Icon from "./Icon";
import { wa } from "@/lib/data";

// Sticky footer bar shown on every page: WhatsApp + Chat (enquiry form)
export default function WhatsAppFloat() {
  return (
    <div className="sticky-bar" role="region" aria-label="Contact us">
      <a className="sb-btn sb-wa" target="_blank" rel="noopener" aria-label="Message us on WhatsApp"
        href={wa("Hi Little Heaven, I'd like to know more.")}>
        <Icon name="whatsapp" size={20} stroke={2} /> WHATSAPP
      </a>
      <Link className="sb-btn sb-chat" href="/contact#book">
        <Icon name="chat" size={20} stroke={2} /> CHAT WITH US
      </Link>
    </div>
  );
}
