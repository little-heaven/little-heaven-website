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
// We operate city by city. To open a new city, add it here with status "open" (or "soon").
export const CITIES = [{ name: "Bengaluru", state: "Karnataka", status: "open" }];
export const OPEN_CITY = "Bengaluru, Karnataka";
export const CITY_LINE = `All services are open in ${OPEN_CITY}`;

export const CONTACT = { phone: "+91 00000 00000", email: "hello@yourdomain.com", hours: "Every day, 8 am – 8 pm", area: "Serving Bengaluru" };

export const wa = (text) => `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;
// What the client does on the site for a service:
//   "book"    fixed price, ready to book (trials, priced consultations)
//   "enquire" needs a conversation first (quotes, pricing on enquiry)
//   "notify"  coming soon
// Set `action: "book"` on any service object to make it directly bookable.
export const actionOf = (s) => (s.status === "soon" ? "notify" : s.action || (s.price ? "book" : "enquire"));
export const ACTION_LABEL = { book: "BOOK NOW", enquire: "ENQUIRE", notify: "NOTIFY ME" };

export const inr = (n) => "₹" + n.toLocaleString("en-IN");

export const BRAND = {
  tagline: "Everything Parenthood Needs. In One Place.",
  motto: "Care. Discover. Nurture. Grow.",
  welcome: "From your baby's first days to their growing milestones, we're here to make your parenting journey easier, happier and more meaningful.",
};

/* ------------------------------------------------------------------
   Nanny care (one service inside Baby Care): trials, packages, add-ons
------------------------------------------------------------------- */
export const trials = [
  { id: "trial-day", name: "Day Nanny", sub: "Daytime care, up to 8–10 hrs", price: 3499, plan: "Nanny trial – Day Nanny (₹3,499)",
    points: ["Feeding, burping & diapering support", "Bath, massage & sleep routine", "Baby laundry & sterilising"] },
  { id: "trial-24", name: "24-hr Nanny", sub: "Round-the-clock, including nights", price: 4999, plan: "Nanny trial – 24-hr Nanny (₹4,999)", popular: true,
    points: ["Night feeds & settling", "Everything in the day plan", "Sleep well — we've got the night"] },
];

export const packages = [
  { n: 1, title: "Child Care", icon: "baby", plan: "Nanny package 1 – Child Care",
    points: ["Newborn & infant care by a trained nanny", "Feeding, bathing, massage, sleep routine", "Day or 24-hr options"] },
  { n: 2, title: "Child & Mom Care", icon: "mom", plan: "Nanny package 2 – Child & Mom Care", featured: true,
    points: ["Everything in Package 1", "Postnatal mom care & massage support", "Breastfeeding & recovery guidance"] },
  { n: 3, title: "Child & Mom Care + Baby Hydrotherapy", icon: "water", plan: "Nanny package 3 – Child & Mom Care + Hydrotherapy",
    points: ["Everything in Package 2", "Baby hydrotherapy sessions", "Supports sleep, digestion & development"] },
];

export const addons = [
  { id: "nutrition", title: "Nutrition consultation", price: 1999, icon: "leaf",
    text: "Diet guidance for mom's recovery and lactation, and for baby's feeding stage." },
  { id: "consult", title: "Online paediatric & gynaecologist consultations", price: 1999, icon: "doctor",
    text: "Video consults with a paediatrician and a gynaecologist from home." },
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

/* ------------------------------------------------------------------
   Service catalogue. To add a service: add an entry to a category's
   `services`. To add a category: add a new object (it appears in the
   nav, footer, home, sitemap and booking form automatically).
   status: "available" | "soon"      price: number (optional)
------------------------------------------------------------------- */
export const categories = [
  {
    slug: "baby-care", title: "Baby Care", icon: "baby", pillar: "care",
    short: "Trained, verified nannies and hands-on baby care at home.",
    intro: "From your baby's very first days, trained and verified care at home, so you can rest, recover and enjoy this time.",
    services: [
      { id: "nanny", title: "Nanny care", status: "available", icon: "baby",
        text: "Day and 24-hour nanny care for newborns and infants, with an easy 4-day trial and care packages that grow with your needs.",
        points: ["Background-verified, trained nannies", "Day or 24-hr options", "4-day trial, then choose a package", "Easy replacement if it's not the right fit"],
        priceNote: "Trials from ₹3,499", detail: true },
      { id: "hydrotherapy", title: "Baby hydrotherapy", status: "available", icon: "water",
        text: "Gentle, guided water sessions that support sleep, digestion and early development.",
        points: ["Guided by trained practitioners", "At home, at your baby's pace", "Included in Package 3 or booked on its own"] },
      { id: "baby-massage", title: "Baby massage & sleep routine", status: "available", icon: "heart",
        text: "Soothing massage and a settled sleep routine, with simple guidance you can keep up yourself.",
        points: ["Technique shown to parents", "Routine tailored to your baby"] },
    ],
  },
  {
    slug: "mother-wellness", title: "Mother Wellness", icon: "mom", pillar: "care",
    short: "Postnatal care and recovery support for new mothers.",
    intro: "Looking after the baby is only half of it. Mothers need care, rest and recovery too.",
    services: [
      { id: "postnatal-care", title: "Postnatal mom care & massage", status: "available", icon: "mom",
        text: "Hands-on postnatal support to help mothers recover comfortably after delivery.",
        points: ["Postnatal massage", "Rest and recovery support", "Available on its own or with nanny care"] },
      { id: "breastfeeding", title: "Breastfeeding & recovery guidance", status: "available", icon: "heart",
        text: "Practical, judgement-free guidance on feeding, comfort and healing.",
        points: ["Latch and positioning help", "Comfort and recovery tips"] },
      { id: "mom-fitness", title: "Gentle postnatal movement & wellbeing", status: "available", icon: "spark",
        text: "Light, safe movement and wellbeing sessions designed for new mothers.",
        points: ["Suitable for new mothers", "Paced to your recovery"] },
    ],
  },
  {
    slug: "play-and-learning", title: "Play & Learning", icon: "spark", pillar: "growth",
    short: "Play-led activities that help little ones learn, speak and grow.",
    intro: "Play-led programmes that support how children think, move, speak and learn, at every age.",
    services: [
      { id: "cognitive-play", title: "Cognitive & sensory play", status: "available", icon: "spark",
        text: "Structured play that builds curiosity, focus and early problem-solving.",
        points: ["Age-appropriate sessions", "Parent-and-child friendly"] },
      { id: "speech", title: "Speech & communication activities", status: "available", icon: "chat",
        text: "Fun activities that encourage first words, listening and confident communication.",
        points: ["Songs, stories and conversation", "Tips for practising at home"] },
      { id: "toddler", title: "Toddler programmes", status: "available", icon: "baby",
        text: "Group programmes for toddlers to explore, socialise and build routines.",
        points: ["Small groups", "Guided by trained facilitators"] },
      { id: "school-ready", title: "School-readiness experiences", status: "available", icon: "book",
        text: "Gentle preparation for school: routines, early skills and confidence.",
        points: ["Early literacy and numeracy play", "Social and emotional readiness"] },
    ],
  },
  {
    slug: "consultations", title: "Consultations", icon: "doctor", pillar: "care",
    short: "Expert guidance from doctors and nutritionists, from home.",
    intro: "Trusted expert advice when you need it, without leaving the house.",
    services: [
      { id: "nutrition", title: "Nutrition consultation", status: "available", icon: "leaf", price: 1999,
        text: "Diet guidance for mom's recovery and lactation, and for baby's feeding stage.", points: ["For mothers and babies"] },
      { id: "consult", title: "Online paediatric & gynaecologist consultations", status: "available", icon: "doctor", price: 1999,
        text: "Video consults with a paediatrician and a gynaecologist from home.", points: ["Book from home", "Add to any service"] },
      { id: "lactation-sleep", title: "Lactation & sleep consultations", status: "available", icon: "heart",
        text: "One-to-one sessions with specialists for feeding and sleep concerns.", points: ["Personalised plan"] },
    ],
  },
  {
    slug: "family-moments", title: "Family Moments", icon: "gift", pillar: "growth",
    short: "Family experiences, workshops and gatherings worth remembering.",
    intro: "Parenthood is full of moments worth celebrating. We help create them.",
    services: [
      { id: "family-days", title: "Family outings & activities", status: "available", icon: "gift",
        text: "Curated outings and activities the whole family can enjoy together.", points: ["For parents and children", "Hosted by our team"] },
      { id: "workshops", title: "Parent & baby workshops", status: "available", icon: "book",
        text: "Hands-on sessions led by experts on topics parents ask about most.", points: ["Small, friendly groups"] },
      { id: "milestones", title: "Milestone celebrations", status: "available", icon: "spark",
        text: "Help planning and hosting the little milestones that matter.", points: ["Simple, thoughtful and stress-free"] },
    ],
  },
  {
    slug: "childrens-interests", title: "Children's Interests", icon: "palette", pillar: "growth",
    short: "Explore, discover and nurture what each child loves.",
    intro: "Every child is unique. We help parents notice what a child enjoys, then connect them with suitable classes, coaches and mentors. The intention is never to label a child or choose their path early, only to offer exposure, encouragement and opportunity.",
    discovery: true,
    services: [
      { id: "sports", title: "Sports & physical abilities", status: "available", icon: "ball",
        text: "Sports, movement, coordination, discipline and teamwork.", points: ["Introductory sessions", "Connect to coaches"] },
      { id: "arts", title: "Arts & creativity", status: "available", icon: "palette",
        text: "Drawing, painting, music, dance, crafts and other creative interests.", points: ["Try before you commit", "Connect to instructors"] },
      { id: "learning", title: "Learning & intellectual development", status: "available", icon: "book",
        text: "Curiosity, cognitive development, communication, problem-solving and early learning.", points: ["Age-appropriate learning play"] },
      { id: "skills", title: "Skills & emerging interests", status: "available", icon: "spark",
        text: "Technology, science, public speaking, creative thinking and other areas children may enjoy exploring.", points: ["Hands-on introductions"] },
      { id: "hobbies", title: "Hobbies & specialised training", status: "available", icon: "heart",
        text: "Connecting children with appropriate classes, coaches, instructors and mentors to develop interests over time.", points: ["Matched to your child", "Progress that grows with them"] },
    ],
  },
  {
    slug: "products", title: "Products", icon: "gift", pillar: "family",
    short: "Mother & Baby Essentials, carefully selected. Coming soon.",
    intro: "A thoughtful range of trusted baby and mother essentials, chosen with the same care as our services.",
    services: [
      { id: "essentials", title: "Mother & Baby Essentials", status: "soon", icon: "gift",
        text: "A carefully selected range of trusted products for mothers and babies.", points: ["Curated, not cluttered", "Launching soon"] },
    ],
  },
  {
    slug: "community", title: "Community", icon: "users", pillar: "family",
    short: "Connect with parents who understand.",
    intro: "Parenthood is easier with people who are going through it too.",
    services: [
      { id: "parent-circles", title: "Parent circles & meetups", status: "available", icon: "users",
        text: "Regular gatherings where parents share, learn and make friends.", points: ["Relaxed and welcoming", "For new and experienced parents"] },
      { id: "expert-talks", title: "Expert talks & Q&As", status: "available", icon: "chat",
        text: "Sessions with doctors, specialists and educators on the questions parents ask most.", points: ["Open to all families"] },
      { id: "family-support", title: "Family assistance", status: "available", icon: "shield",
        text: "A friendly team to help with questions, referrals and day-to-day family needs.", points: ["Reach us on WhatsApp"] },
    ],
  },
];

export const pillars = [
  { id: "care", title: "Care & Wellness", text: "Supporting mothers and babies through trusted care services, wellness programmes, consultations and professional assistance." },
  { id: "growth", title: "Growth & Experiences", text: "Helping children explore, learn and develop through age-appropriate activities such as art, music, cognitive play, speech and communication activities, toddler programmes and school-readiness experiences." },
  { id: "family", title: "Family & Lifestyle", text: "Making family life easier and more enjoyable through trusted baby products, family assistance, social gatherings, parent communities and memorable family experiences." },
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
  ["Which cities do you operate in?", "We operate city by city. Right now, all of our services are open in Bengaluru, Karnataka. As we grow, we'll open in more cities, so message us if you'd like to be told when we reach yours."],
  ["What is Little Heaven?", "Little Heaven is a parenthood company: baby care, mother wellness, expert consultations, developmental activities, children's interests, family experiences, products and a parent community, in one place."],
  ["How do I book a service?", "Pick a service and tap Book Now (fixed-price services like trials and consultations) or Enquire (everything else), then send us your details on WhatsApp. Our team will take it from there."],
  ["How does the nanny trial work?", "Choose Day (₹3,499) or 24-hr (₹4,999). Either is valid for 4 days, so you can experience the service before choosing a package."],
  ["Are the nannies verified?", "Yes. Every nanny goes through ID and background verification and training before placement."],
  ["What if we don't like our nanny?", "Tell us and we'll arrange a replacement."],
  ["Can I add consultations to any service?", "Yes. Nutrition consultation and online paediatric & gynaecologist consultations are ₹1,999 each, on top of any trial or package."],
  ["Will you push my child into one activity?", "Never. We offer exposure and encouragement so children can discover their own interests, at their own pace."],
  ["Which services are for me?", "Our services are grouped into three family pages: For Baby (birth to about five years), For Mom (recovery, feeding and wellbeing) and For Baby & Mom (services that support you both). Many services appear on more than one page."],
  ["Do you offer services at home?", "Most of our care services can be delivered at home, including nanny care, postnatal massage and baby massage. Consultations and classes may be online or at a partner venue. Each service page says how it is delivered."],
  ["Is the information on your website medical advice?", "No. Our health information is general and based on public guidance from WHO, the AAP and others. It does not replace advice from your doctor. In an emergency, call 112."],
  ["Can I book nanny care and postnatal care together?", "Yes. Package 2 includes postnatal mom care and massage support alongside baby care. You can also book postnatal massage on its own."],
  ["When will Mother & Baby Essentials launch?","It's coming soon. Message us and we'll let you know as soon as it's ready."],
];

/* Enquiry options for the booking form: category -> list of services.
   `value` is the plan string used in /contact?plan=... deep links. */
export const GENERAL = "General enquiry / not sure yet";
export const enquiryOptions = categories.map((c) => ({
  slug: c.slug,
  title: c.title,
  items: c.services.flatMap((s) => {
    const base = `${c.title} – ${s.title}`;
    if (s.detail) {
      return [
        ...trials.map((t) => ({ label: `${s.title}: 4-day trial, ${t.name} (${inr(t.price)})`, value: t.plan, action: "book" })),
        ...packages.map((p) => ({ label: `${s.title}: Package ${p.n}, ${p.title}`, value: p.plan, action: "enquire" })),
      ];
    }
    if (s.status === "soon") return [{ label: `${s.title} (notify me when it launches)`, value: base, action: "enquire" }];
    return [{ label: s.price ? `${s.title} (${inr(s.price)})` : s.title, value: base, action: actionOf(s) }];
  }),
}));
export const allPlans = enquiryOptions.flatMap((c) => c.items.map((i) => i.value));

export const getCategory = (slug) => categories.find((c) => c.slug === slug);
