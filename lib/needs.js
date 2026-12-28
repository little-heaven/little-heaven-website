// What a parent needs, and which services answer it. Used to group pages and to link related services.
export const NEEDS = [
  { slug: "rest-and-recovery", label: "Rest and recovery", blurb: "Care for the mother's body after birth", services: ["postnatal-massage", "postnatal-mother-care", "postpartum-physiotherapy", "postnatal-yoga-fitness", "mother-baby-massage-combo"] },
  { slug: "feeding-and-nutrition", label: "Feeding and nutrition", blurb: "Breastfeeding help and eating well after birth", services: ["breastfeeding", "lactation-consultant", "maternal-nutrition", "nutritionist"] },
  { slug: "sleep-and-night-support", label: "Sleep and night support", blurb: "Hands for the night and the long days", services: ["night-nanny-support", "newborn-infant-care", "additional-caregiver-hours", "hourly-babysitting"] },
  { slug: "baby-comfort", label: "Baby comfort and bonding", blurb: "Touch, bath time and calm", services: ["baby-massage", "baby-hydrotherapy", "baby-bathing-hygiene", "baby-massage-bathing-combo", "mother-baby-massage-combo"] },
  { slug: "mind-and-wellbeing", label: "Mind and wellbeing", blurb: "Emotional support for new parents", services: ["postnatal-emotional"] },
  { slug: "play-and-development", label: "Play and development", blurb: "Activities, milestones and childcare", services: ["sensory-development-activities", "milestones", "parent-baby-workshops", "toddler-childcare", "hourly-babysitting"] },
  { slug: "doctors-at-home", label: "Doctors at home", blurb: "Specialist consults without the clinic trip", services: ["paediatrician", "gynaecologist", "physiotherapist", "nutritionist", "lactation-consultant"] },
  { slug: "full-care-packages", label: "Full care packages", blurb: "Days or weeks of care in one plan", services: ["baby-and-mom-care", "personalised-mother-baby-care", "postnatal-mother-care", "newborn-infant-care", "essentials"] },
];

export const needsFor = (slug) => NEEDS.filter((n) => n.services.includes(slug));
// Other services that answer the same need, nearest need first, without repeats.
export function relatedByNeed(slug, limit = 8) {
  const out = [];
  for (const n of needsFor(slug)) for (const s of n.services) if (s !== slug && !out.includes(s)) out.push(s);
  return out.slice(0, limit);
}
