import { SERVICES, hasPrice, priceLine } from "@/lib/audience";
import { AREA_PAGES } from "@/lib/areas";

// Add-on pages: /areas/<area>/add-ons/<service>. Every individual service can be added on top of a care
// package, so each one gets a page in every area, framed as "add this to your plan" (the service pages
// themselves are framed as "book this on its own"). Same data, different angle, own title and wording.
export const addonServices = () => SERVICES.filter((s) => s.kind === "service" && s.status !== "soon" && s.enabled !== false);
export const addonParams = () => AREA_PAGES.flatMap((a) => addonServices().map((s) => ({ area: a.slug, service: s.slug })));
export const packagesFor = (s) => ({
  includedIn: SERVICES.filter((p) => p.kind === "package" && p.enabled !== false && (p.coversAddons || []).includes(s.slug)),
  canAddTo: SERVICES.filter((p) => p.kind === "package" && p.enabled !== false && !(p.coversAddons || []).includes(s.slug)),
});

const lc = (t) => (t ? t.charAt(0).toLowerCase() + t.slice(1) : t);
const pick = (arr, n) => arr[n % arr.length];
const list = (a) => (a.length > 1 ? `${a.slice(0, -1).join(", ")} and ${a[a.length - 1]}` : a[0] || "");

// Per service: [short phrase for the description, why families add it to a plan].
const ANGLE = {
  "baby-massage": ["A gentle baby massage added to your care plan", "Many families add a baby massage to the care they already have, so the daily routine ends with a calm, unhurried session. It slots in beside caregiver hours without changing anything else."],
  "baby-hydrotherapy": ["Baby hydrotherapy added to your care plan", "Hydrotherapy is set up in your own home, so the equipment comes to you and your baby never has to leave the house. Families add it to a plan for a calm, guided warm-water session after the safety checks."],
  "postnatal-massage": ["Postnatal massage added to your care plan", "Postnatal recovery is easier when the massage happens at home, between feeds and rest. Add it to a package so your own care is part of the plan, not an extra to arrange."],
  "breastfeeding": ["Breastfeeding support added to your care plan", "Feeding questions come up at odd hours, so many mothers add breastfeeding support to their package. A trained person helps with positioning and latch at home, as part of the plan."],
  "postnatal-emotional": ["Emotional wellbeing support added to your care plan", "The weeks after birth can feel heavy even when everything is going well. Adding a gentle emotional wellbeing session to your plan gives you someone to talk to, without having to go anywhere."],
  "milestones": ["Milestone planning added to your care plan", "Milestone planning is a good add-on when a first-month, six-month or first-birthday celebration is coming up. We help plan it simply, so it does not add to the load of caring for a new baby."],
  "baby-bathing-hygiene": ["Baby bathing and hygiene added to your care plan", "A safe, practised bath is one of the first things new parents hand over. Add bathing and hygiene to your plan to have it done by someone trained, at the same time each day."],
  "baby-massage-bathing-combo": ["A massage and bathing combo added to your care plan", "The combination of a massage and a bath is a natural routine, so many families add both at once. One visit, done properly, in the order that suits your baby."],
  "hourly-babysitting": ["Hourly babysitting added to your care plan", "Some days need a little more help than the plan covers. Add hourly babysitting for the hours you need, with a verified caregiver, without changing your main package."],
  "sensory-development-activities": ["Sensory activities added to your care plan", "Simple sensory play, matched to your child's age, makes a good addition to a care plan. It gives the hours a clear purpose, beyond keeping an eye on things."],
  "night-nanny-support": ["Night nanny support added to your care plan", "Broken nights are the hardest part for many new parents. Add night support to a day package, so you sleep while a trained caregiver looks after the baby."],
  "postnatal-yoga-fitness": ["Postnatal yoga and fitness added to your care plan", "Gentle movement is easier to keep up when the session comes to you. Add postnatal yoga and fitness to your plan and begin once your doctor says you are ready."],
  "postpartum-physiotherapy": ["Postpartum physiotherapy added to your care plan", "Physiotherapy after birth often helps with the core, the back and the pelvic floor. Adding it to your plan puts recovery on the calendar, at home, with a qualified person."],
  "mother-baby-massage-combo": ["A mother and baby massage combo added to your care plan", "Mother and baby each get a massage in the same visit, which saves a second booking and a second wait. A good fit when you want one calm hour for both of you."],
  "additional-caregiver-hours": ["Extra caregiver hours added to your care plan", "Extra hours are made for the days a package does not stretch far enough. Tell us how many you need and we add them, ideally with the caregiver you already know."],
  "maternal-nutrition": ["Maternal nutrition guidance added to your care plan", "What a new mother eats matters for recovery and feeding. Add nutrition guidance to your plan and get practical, home-based advice that fits your meals, not a generic diet sheet."],
};

export function addonCopy(a, s) {
  const ai = Math.max(0, AREA_PAGES.findIndex((x) => x.slug === a.slug));
  const si = Math.max(0, addonServices().findIndex((x) => x.slug === s.slug));
  const n = ai * 5 + si * 3 + ai * si;
  const T = s.title, A = a.name;
  const [short, why] = ANGLE[s.slug] || [`${T} added to your care plan`, `Add ${T} to the care you already have, so everything is in one plan.`];
  const near = Array.from({ length: 2 }, (_, i) => a.nearby[(si + i) % a.nearby.length]);
  const story = a.story?.[(ai + si) % (a.story?.length || 1)] || a.hero;
  return {
    n, short, near,
    hero: pick([`Add ${T} to your plan in ${A}`, `${T} as an add-on in ${A}`, `Make ${T} part of your care in ${A}`, `${A}: add ${T} to your package`], n),
    what: pick([`What the add-on gives you`, `What you add in ${A}`, `Inside this add-on`, `What is added to your plan`], n + 1),
    how: pick([`How to add it in ${A}`, `Adding it takes three steps`, `From message to add-on in ${A}`, `Adding ${T.toLowerCase()} to your plan`], n + 2),
    faq: pick([`Add-on questions from ${A}`, `Before you add it in ${A}`, `${A} add-on questions, answered`, `Asked by ${A} families`], n + 3),
    lede: `${why} ${story}`,
  };
}

export function addonMeta(a, s) {
  const { n, short, near } = addonCopy(a, s);
  const T = s.title, A = a.name;
  const titles = [`${T} Add-on in ${A}`, `Add ${T} to Your Plan, ${A}`, `${A}: ${T} Add-on`, `${T} Add-on, ${A} Bengaluru`, `Add-on: ${T} in ${A}`, `Add ${T}, ${A}`, `${T} Add-on, ${A}`];
  const title = [pick(titles, n), ...titles].find((t) => t.length <= 44) || titles.reduce((x, y) => (y.length < x.length ? y : x));
  const price = hasPrice(s) ? ` ${priceLine(s)}.` : "";
  const tails = [
    `Add it to any care package and book on WhatsApp.`,
    `Available in ${A}, ${near[0]} and ${near[1]}. Message us to add it.`,
    `Add it on top of a package, with the price shown up front.`,
    `Mix it with a package, or book it alone. Ask us on WhatsApp.`,
  ];
  let description = "";
  for (let k = 0; k < tails.length && (!description || description.length > 158); k++) description = `${short} in ${A}, Bengaluru.${price} ${pick(tails, n + k)}`;
  if (description.length > 158) description = `${short} in ${A}, Bengaluru.${price}`.slice(0, 158).replace(/\s+\S*$/, "") + (price ? "" : "");
  return { title, description };
}

export function addonFaqs(a, s) {
  const { includedIn, canAddTo } = packagesFor(s);
  const T = s.title, A = a.name;
  const out = [];
  out.push([`Can I add ${T} to my care package in ${A}?`, `Yes. ${T} can be added on top of a care package for families in ${A}. Message us your locality and the package you have, and we confirm the timing.`]);
  if (includedIn.length) out.push([`Which packages already include ${T}?`, `${list(includedIn.map((p) => p.title))} already include it, so you would not need to add it separately.`]);
  else out.push([`Is ${T} part of any package?`, `It is not part of a standard package, so it is booked as an add-on. You can add it to any care package.`]);
  out.push([`How much is ${T} as an add-on in ${A}?`, hasPrice(s) ? `${priceLine(s)}. The price is the same across Bengaluru, so ${A} costs no more than anywhere else.` : `We confirm the price when you enquire from ${A}.`]);
  out.push([`Can I book ${T} without a package?`, `Yes. It is also available on its own. You can start with one session and add more later.`]);
  const ai = Math.max(0, AREA_PAGES.findIndex((x) => x.slug === a.slug));
  const f = s.faqs?.length ? s.faqs[ai % s.faqs.length] : null;
  if (f) out.push([f[0] || f.q, f[1] || f.a]);
  return out.slice(0, 5);
}
