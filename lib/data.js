// Set your real WhatsApp number (country code + number, digits only)
export const WHATSAPP_NUMBER = "910000000000";

// TODO: replace with your real contact details
export const SITE_URL = "https://www.littleheaven.example"; // TODO: your real domain
export const COMPANY = {
  legal: "Little Heaven Care Services Pvt. Ltd.", // dummy
  address: "No. 42, 2nd Floor, 100 Feet Road, Indiranagar, Bengaluru, Karnataka 560038", // dummy
  gst: "29ABCDE1234F1Z5", // dummy GSTIN
};
export const AREAS = ["Indiranagar", "Koramangala", "HSR Layout", "Whitefield", "Jayanagar", "JP Nagar", "Marathahalli", "Bellandur", "Sarjapur Road", "Hebbal", "Yelahanka", "Electronic City"];
export const CONTACT = { phone: "+91 00000 00000", email: "hello@yourdomain.com", hours: "Every day, 8 am – 8 pm", area: "Serving Bengaluru" };

export const wa = (text) => `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;

export const trials = [
  { id: "trial-day", name: "Day Nanny", sub: "Daytime care, up to 8–10 hrs", price: 3499, plan: "Trial – Day Nanny (₹3,499)",
    points: ["Feeding, burping & diapering support", "Bath, massage & sleep routine", "Baby laundry & sterilising"] },
  { id: "trial-24", name: "24-hr Nanny", sub: "Round-the-clock, including nights", price: 4999, plan: "Trial – 24-hr Nanny (₹4,999)", popular: true,
    points: ["Night feeds & settling", "Everything in the day plan", "Sleep well — we've got the night"] },
];

export const packages = [
  { n: 1, title: "Child Care", icon: "baby", plan: "Package 1 – Child Care",
    points: ["Newborn & infant care by a trained nanny", "Feeding, bathing, massage, sleep routine", "Day or 24-hr options"] },
  { n: 2, title: "Child & Mom Care", icon: "mom", plan: "Package 2 – Child & Mom Care", featured: true,
    points: ["Everything in Package 1", "Postnatal mom care & massage support", "Breastfeeding & recovery guidance"] },
  { n: 3, title: "Child & Mom Care + Baby Hydrotherapy", icon: "water", plan: "Package 3 – Child & Mom Care + Hydrotherapy",
    points: ["Everything in Package 2", "Baby hydrotherapy sessions", "Supports sleep, digestion & development"] },
];

export const addons = [
  { id: "nutrition", title: "Nutrition consultation", price: 1999, icon: "leaf",
    text: "Diet guidance for mom's recovery and lactation, and for baby's feeding stage." },
  { id: "consult", title: "Online paediatric & gynaecologist consultations", price: 1999, icon: "doctor",
    text: "Video consults with a paediatrician and a gynaecologist from home." },
];

export const steps = [
  ["Tell us your needs", "Share a few details on a quick call or WhatsApp."],
  ["Meet your nanny", "We match a verified, trained nanny to your family."],
  ["Start your trial", "4 days to see if we're the right fit. Then pick a package."],
];

export const why = [
  ["Verified", "Police and ID checks on every nanny.", "shield"],
  ["Trained", "Newborn care, hygiene and safety training.", "cap"],
  ["Easy replacement", "Not the right fit? We swap quickly.", "swap"],
  ["Always reachable", "A care coordinator is a message away.", "chat"],
];

export const faqs = [
  ["How does the trial work?", "Choose Day (₹3,499) or 24-hr (₹4,999). Either is valid for 4 days, so you can experience the service before choosing a package."],
  ["Are the nannies verified?", "Yes. Every nanny goes through ID and background verification and training before placement."],
  ["What if we don't like our nanny?", "Tell us and we'll arrange a replacement."],
  ["Can I add consultations to any package?", "Yes. Nutrition consultation and online paediatric & gynaecologist consultations are ₹1,999 each, on top of any trial or package."],
];

export const testimonials = [
  ["I finally slept through the night. The nanny was calm and so good with our newborn.", "Placeholder, Bengaluru"],
  ["The mom-care support made my recovery so much easier.", "Placeholder, Bengaluru"],
  ["Hydrotherapy sessions helped our baby sleep better. Loved it.", "Placeholder, Bengaluru"],
];

export const plans = [
  ...trials.map((t) => t.plan),
  ...packages.map((p) => p.plan),
];

export const inr = (n) => "₹" + n.toLocaleString("en-IN");
