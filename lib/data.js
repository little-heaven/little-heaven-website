// Set your real WhatsApp number (country code + number, digits only)
export const WHATSAPP_NUMBER = "910000000000";

// TODO: replace with your real contact details
export const SITE_URL = "https://littleheaven.in";
// Bump this when page content changes: it is the <lastmod> in the sitemap (a moving "now" makes Google ignore lastmod).
export const CONTENT_UPDATED = "2026-12-28";
export const COMPANY = {
  legal: "Little Heaven Care Services Pvt. Ltd.", // dummy
  address: "No. 42, 2nd Floor, 100 Feet Road, Indiranagar, Bengaluru, Karnataka 560038", // dummy
  gst: "29ABCDE1234F1Z5", // dummy GSTIN
};
export const AREAS = ["Indiranagar", "Koramangala", "HSR Layout", "Whitefield", "Jayanagar", "JP Nagar", "Marathahalli", "Bellandur", "Sarjapur Road", "Hebbal", "Yelahanka", "Electronic City"];
// We operate city by city. To open a new city, add it here with status "open" (or "soon").
export const CITIES = [{ name: "Bengaluru", state: "Karnataka", status: "open" }];
export const OPEN_CITY = "Bengaluru, Karnataka";
export const CITY_LINE = `All services are open in ${OPEN_CITY}`;

export const CONTACT = { phone: "+91 00000 00000", email: "hello@yourdomain.com", hours: "Every day, 8 am – 8 pm", area: "Serving Bengaluru" };

export const wa = (text) => `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;

export const inr = (n) => "₹" + n.toLocaleString("en-IN");

export const BRAND = {
  tagline: "Everything Parenthood Needs. In One Place.",
  motto: "Care. Discover. Nurture. Grow.",
  welcome: "Care for your baby, care for you, and care for both of you together. Trusted care at home in Bengaluru, from the first days onward.",
};

export const feel = [
  "This is a place created for parents and families.",
  "I can find trusted support for my baby and myself.",
  "My child's development, interests and experiences matter here.",
  "I can discover services without searching across multiple platforms.",
  "This brand understands both the challenges and joys of parenthood.",
  "I can connect with a community of parents like me.",
];

export const faqs = [
  ["What is Little Heaven?", "Little Heaven is a parenthood company in Bengaluru. We offer care for babies, care for moms, and care for both of you, all in one place."],
  ["Which services are for me?", "Choose a care group: Baby Care (birth to five years), Mom Care (recovery, feeding and wellbeing) or Baby & Mom Care (care for both of you). Each group has core care packages, plus individual services and expert consultations you can add."],
  ["Which cities do you operate in?", "We open city by city. Right now every service is available in Bengaluru, Karnataka. Message us if you would like to hear when we reach your city."],
  ["How do I book a service?", "Open a service and tap Enquire now. Send your details and we'll share pricing and continue on WhatsApp."],
  ["What are add-ons?", "Add-ons are individual services (such as baby massage or postnatal yoga) and expert consultations (paediatrician, gynaecologist, lactation consultant, nutritionist and physiotherapist). Book them on their own or add them to any care package."],
  ["Are the caregivers verified?", "Yes. Every caregiver is ID and background verified, and trained in newborn care, hygiene and safety before placement."],
  ["What if we don't like our caregiver?", "Tell us and we'll arrange a replacement."],
  ["Do you offer services at home?", "Most of our care services are delivered at home, including newborn care, baby massage and postnatal massage. Consultations can be online or at home. Each service page says how it is delivered."],
  ["Can I book baby care and mom care together?", "Yes. Baby and Mom Care is a 15 or 30 day package for both of you, and Personalised Mother & Baby Care is built around your family."],
  ["Can I add a consultation to a package?", "Yes. Paediatrician, gynaecologist, lactation consultant, mother & child nutritionist and physiotherapist consultations can be added to any package, or booked on their own."],
  ["Is the information on your website medical advice?", "No. Our health information is general and based on public guidance from WHO, the AAP and others. It does not replace advice from your doctor. In an emergency, call 112."],
  ["When will Parent & Baby Workshops and Mom & Baby Essentials launch?", "Both are coming soon. Message us and we'll let you know as soon as they are ready."],
];

export const GENERAL = "General enquiry / not sure yet";
