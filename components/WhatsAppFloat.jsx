import Icon from "./Icon";
import { wa } from "@/lib/data";

export default function WhatsAppFloat() {
  return (
    <a className="wa" target="_blank" rel="noopener" aria-label="Chat on WhatsApp"
      href={wa("Hi Little Heaven, I'd like to know more about your nanny services.")}>
      <Icon name="whatsapp" size={22} stroke={2} /> CHAT
    </a>
  );
}
