// Set your real WhatsApp number (country code + number, digits only)
export const WHATSAPP_NUMBER = "910000000000";

// TODO: replace with your real contact details
export const SITE_URL = "https://littleheaven.in";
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
  welcome: "Care for your baby, care for you, and care for both of you together. Trusted services at home in Bengaluru, from the first days to the first passions.",
};

/* ------------------------------------------------------------------
   Nanny care (a service in Baby Care and Baby & Mom Care): trials and packages
------------------------------------------------------------------- */
export const trials = [
  { id: "trial-day", name: "Day Nanny", sub: "Daytime care, up to 8–10 hrs", price: 3499, plan: "Nanny trial – Day Nanny (₹3,499)",
    points: ["Feeding, burping & diapering support", "Bath, massage & sleep routine", "Baby laundry & sterilising"] },
  { id: "trial-24", name: "24-hr Nanny", sub: "Round-the-clock, including nights", price: 4999, plan: "Nanny trial – 24-hr Nanny (₹4,999)", popular: true,
    points: ["Night feeds & settling", "Everything in the day plan", "Sleep well — we've got the night"] },
];

export const packages = [
  { n: 1, title: "Baby only", icon: "baby", plan: "Nanny package 1 – Baby only",
    points: ["Newborn & infant care by a trained nanny", "Feeding, bathing, massage, sleep routine", "Day or 24-hr options"] },
  { n: 2, title: "Baby & mom support", icon: "mom", plan: "Nanny package 2 – Baby & mom support", featured: true,
    points: ["Everything in Package 1", "Postnatal massage and recovery support", "Breastfeeding & recovery guidance"] },
  { n: 3, title: "Baby & mom support + hydrotherapy", icon: "water", plan: "Nanny package 3 – Baby & mom support + hydrotherapy",
    points: ["Everything in Package 2", "Baby hydrotherapy sessions", "Supports sleep, digestion & development"] },
];

export const nannySteps = [
  ["Tell us your needs", "Share a few details on a quick call or WhatsApp."],
  ["Meet your nanny", "We match a verified, trained nanny to your family."],
  ["Start your trial", "4 days to see if we're the right fit. Then pick a package."],
];

export const nannyTrust = [
  ["Verified", "Police and ID checks on every nanny."],
  ["Trained", "Newborn care, hygiene and safety training."],
  ["Easy replacement", "Not the right fit? We swap quickly."],
  ["Always reachable", "A care coordinator is a message away."],
];

export const journey = [
  ["Explore", "Introduce children to a range of age-appropriate activities and experiences."],
  ["Discover", "Observe their interests, preferences, strengths and enthusiasm."],
  ["Identify", "Help parents understand which activities and fields their children naturally enjoy."],
  ["Nurture", "Connect children with suitable classes, mentors, coaches and learning opportunities."],
  ["Develop", "Support consistent practice, skill development and long-term growth as interests evolve."],
];

export const feel = [
  "This is a place created for parents and families.",
  "I can find trusted support for my baby and myself.",
  "My child's development, interests and experiences matter here.",
  "I can discover services without searching across multiple platforms.",
  "This brand understands both the challenges and joys of parenthood.",
  "I can connect with a community of parents like me.",
];

export const faqs = [
  ["What is Little Heaven?", "Little Heaven is a parenthood company in Bengaluru. We offer care for babies, care for moms, and services for both of you, plus a parent community, all in one place."],
  ["Which services are for me?", "Choose a care group: Baby Care (birth to five years), Mom Care (recovery, feeding and wellbeing) or Baby & Mom Care (services that support you both). Each service has one name and one page, and shows who it is for."],
  ["Which cities do you operate in?", "We open city by city. Right now every service is available in Bengaluru, Karnataka. Message us if you would like to hear when we reach your city."],
  ["How do I book a service?", "Open a service and tap Book now (fixed-price services) or Enquire now (services that need a quick conversation). Send your details and we'll continue on WhatsApp."],
  ["How does the nanny trial work?", "Choose a Day Nanny trial (₹3,499) or a 24-hr Nanny trial (₹4,999). Both last 4 days, so you can see the care first and then choose a package."],
  ["Are the nannies verified?", "Yes. Every nanny is ID and background verified, and trained in newborn care, hygiene and safety before placement."],
  ["What if we don't like our nanny?", "Tell us and we'll arrange a replacement."],
  ["Do you offer services at home?", "Most of our care services can be delivered at home, including nanny care, postnatal massage and baby massage. Consultations and classes may be online or at a partner venue. Each service page says how it is delivered."],
  ["Can I book nanny care and postnatal care together?", "Yes. Package 2 includes postnatal massage and recovery support alongside baby care. You can also book postnatal massage on its own."],
  ["Can I add a consultation to any service?", "Yes. Nutrition and online paediatric or gynaecologist consultations are ₹1,999 each and can be added to any trial or package."],
  ["Will you push my child into one activity?", "Never. We offer taster sessions and encouragement so children can find their own interests, at their own pace."],
  ["Is the information on your website medical advice?", "No. Our health information is general and based on public guidance from WHO, the AAP and others. It does not replace advice from your doctor. In an emergency, call 112."],
  ["When will Mom & Baby Essentials launch?", "It's coming soon. Message us and we'll let you know as soon as it's ready."],
];

export const GENERAL = "General enquiry / not sure yet";
