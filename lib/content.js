// Shared page copy. Service-level facts, FAQs and sources live with each service in lib/audience.js.

// How it works: five steps. `who` says whether this step is yours or ours, so the page reads at a glance.
export const HOW_STEPS = [
  { icon: "grid", who: "You", title: "Choose your care", short: "Pick Baby Care, Mom Care or Baby & Mom Care.",
    detail: "Start with a core care package, or pick individual services and expert consultations. Each page lists what is included, and what is not.", time: "2 minutes" },
  { icon: "chat", who: "You", title: "Send an enquiry", short: "Tell us what you need on WhatsApp or the form.",
    detail: "Share your baby's age or your due date, what help you want, and the days that suit you. There is nothing to pay at this stage.", time: "2 minutes" },
  { icon: "check", who: "We", title: "We match and confirm", short: "Your care coordinator confirms everything.",
    detail: "We match a verified caregiver or expert, agree timing and duration, and share the price before anything starts.", time: "Same day, usually" },
  { icon: "home", who: "We", title: "Care begins", short: "At home in Bengaluru, or online for consultations.",
    detail: "Your caregiver arrives at the agreed time and follows your routine. Experts consult online or at home, as you prefer.", time: "On your date" },
  { icon: "heart", who: "Together", title: "We stay with you", short: "Adjust, add on or swap, any time.",
    detail: "Add a consultation, extend the hours or ask for a different caregiver. Your coordinator is a message away throughout.", time: "Throughout" },
];

export const HOW_PROMISES = [
  ["shield", "Verified and trained", "Every caregiver is ID and background verified, and trained in newborn care, hygiene and safety."],
  ["swap", "Easy replacement", "If the match is not right, tell us and we will arrange a replacement."],
  ["chat", "Always reachable", "A care coordinator on WhatsApp, from first message to last visit."],
  ["gift", "Clear scope", "Every service lists what is included and what is not, before you book."],
];

export const HOW_CHOOSE = [
  ["Core care packages", "Complete care for a set duration, such as 2, 4 or 8 hours, 15 or 30 days, or a plan built around you.", "Best when you want one team looking after the whole routine."],
  ["Individual services", "Single sessions, hours or nights: a massage, a bath, a babysitting block, a night nanny.", "Best for a specific need, or to top up a package."],
  ["Expert consultations", "Paediatrician, gynaecologist, lactation consultant, nutritionist or physiotherapist.", "Best for questions that need an expert. Add to any package, or book alone."],
];

export const DISCLAIMER = "General information from public sources, not medical advice. Please speak to your doctor about your own situation.";
