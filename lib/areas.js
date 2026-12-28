// One entry per Bengaluru area we serve. Each page has its own copy, featured services, FAQs and layout.
// Write only what is true for Little Heaven. Never add made-up local facts (landmarks, distances, reviews).
//
// order:   the order of the three main blocks on that page ("packages", "services", "story").
// style:   how the story block looks: "split" (text beside a checklist), "stacked" (text, then chips) or "steps" (numbered).
// featured: service slugs shown first in the services block (skipped if switched off in the CRM).
export const AREA_PAGES = [
  {
    slug: "indiranagar", name: "Indiranagar", order: ["services", "story", "packages"], style: "split",
    metaTitle: "Baby & Mom Care at Home in Indiranagar",
    metaDescription: "Baby massage, postnatal massage, nannies and expert consults at home in Indiranagar, Bengaluru. See prices and what is included, and book on WhatsApp.",
    hero: "Trained caregivers and experts who come to you, so a new baby does not mean a trip across the city.",
    featured: ["baby-massage", "postnatal-massage", "hourly-babysitting", "paediatrician"],
    nearby: ["Domlur", "CV Raman Nagar", "Old Airport Road", "HAL", "Ulsoor"],
    storyTitle: "Care that fits a busy Indiranagar household",
    story: [
      "If you are balancing a demanding work schedule with a new baby in Indiranagar, Little Heaven brings the care to your home, so you can rest, recover and keep your routine.",
      "Begin with one session, such as a baby massage or a postnatal massage, or choose a care package with a set number of hours. Tell us your locality when you message and we confirm timing.",
    ],
    points: ["No travelling with a newborn", "One session or a full package", "Prices shown before you book", "A care coordinator on WhatsApp"],
    faqs: [
      ["Can I book just one session in Indiranagar?", "Yes. Single sessions such as baby massage or postnatal massage can be booked on their own, or added to a care package later."],
      ["Do you also come to Domlur and CV Raman Nagar?", "Yes, we serve families around Indiranagar, including Domlur, CV Raman Nagar and Old Airport Road. Message us your locality and we confirm availability."],
    ],
  },
  {
    slug: "koramangala", name: "Koramangala", order: ["packages", "story", "services"], style: "steps",
    metaTitle: "Baby & Mom Care at Home in Koramangala",
    metaDescription: "Newborn care packages, postnatal mother care and consultations at home in Koramangala, Bengaluru. Compare packages with prices and book on WhatsApp.",
    hero: "Care packages for newborns and new mothers, delivered at home in Koramangala.",
    featured: ["night-nanny-support", "postnatal-massage", "breastfeeding", "maternal-nutrition"],
    nearby: ["Ejipura", "Madiwala", "Viveknagar", "BTM Layout", "Adugodi"],
    storyTitle: "From first message to first visit",
    story: [
      "If you live in Koramangala or nearby, getting care at home takes three steps. There is no clinic visit to plan around a feeding schedule.",
    ],
    points: ["Message us on WhatsApp with your needs and your locality", "We match a trained caregiver or expert and confirm the time", "Care starts at home, and your coordinator stays in touch"],
    faqs: [
      ["Which care package suits a newborn in Koramangala?", "Newborn and Infant Care is built around hourly blocks for the early weeks. Postnatal Mother Care focuses on the mother's recovery, and Baby and Mom Care combines both. Compare them on the packages page."],
      ["Do you serve Ejipura, Madiwala and BTM Layout too?", "Yes, we serve families around Koramangala including Ejipura, Madiwala, Viveknagar and BTM Layout. Send us your locality to confirm timing."],
    ],
  },
  {
    slug: "hsr-layout", name: "HSR Layout", order: ["story", "packages", "services"], style: "stacked",
    metaTitle: "Baby & Mom Care at Home in HSR Layout",
    metaDescription: "Postnatal massage, baby care, lactation support and physiotherapy at home in HSR Layout, Bengaluru. See what is included, then book on WhatsApp.",
    hero: "New-baby help and mother-care sessions at home in HSR Layout and around.",
    featured: ["postnatal-massage", "breastfeeding", "postpartum-physiotherapy", "baby-massage"],
    nearby: ["Agara", "Parangi Palya", "Haralur Road", "Bommanahalli", "Somasundarapalya"],
    storyTitle: "Recovery and feeding support, without leaving home",
    story: [
      "The first weeks after birth are about two things: the baby settling, and the mother recovering. In HSR Layout we can bring both to your living room, from postnatal massage to one-to-one help with feeding.",
      "Every service page lists what is included and what is not, so you know what a session covers before you book. Anything clinical stays with your doctor, and we are clear about where our support ends.",
    ],
    points: [],
    faqs: [
      ["Is lactation support available at home in HSR Layout?", "Yes, one-to-one feeding support is available at home or online. It works alongside your doctor or paediatrician and does not replace medical care."],
      ["Can I combine postnatal massage and physiotherapy?", "Yes. They are separate services, and you can book them on different days. Your physiotherapist will ask about your delivery and recovery first."],
    ],
  },
  {
    slug: "whitefield", name: "Whitefield", order: ["packages", "services", "story"], style: "split",
    metaTitle: "Baby & Mom Care at Home in Whitefield",
    metaDescription: "Night nannies, hourly caregivers, baby massage and postnatal care at home in Whitefield, Bengaluru. Compare prices and book on WhatsApp.",
    hero: "Caregiver hours and postnatal care at home in Whitefield, for families far from family help.",
    featured: ["night-nanny-support", "hourly-babysitting", "baby-massage", "paediatrician"],
    nearby: ["ITPL", "Kadugodi", "Hoodi", "Brookefield", "Varthur"],
    storyTitle: "When help is not next door",
    story: [
      "If you live far from grandparents and relatives, a new baby can feel like a lot to manage alone. A trained night nanny or a few hours of daytime care can make the difference between exhausted and coping.",
      "You choose how much help you want, from a single night to a full package. Message us your locality, such as ITPL, Hoodi or Brookefield, and we confirm timing.",
    ],
    points: ["Night and daytime caregiver options", "Book by the hour, the night or the package", "Verified, trained caregivers", "Add a consult with a paediatrician"],
    faqs: [
      ["Can I book a night nanny in Whitefield?", "Yes, Night Nanny Support is a per-night service, so you can start with one night. Tell us your locality and dates and we confirm availability."],
      ["Do you cover Hoodi, Brookefield and Varthur?", "We serve families around Whitefield including Hoodi, Brookefield, Kadugodi and Varthur. Message us and we confirm timing for your address."],
    ],
  },
  {
    slug: "jayanagar", name: "Jayanagar", order: ["story", "services", "packages"], style: "stacked",
    metaTitle: "Baby & Mom Care at Home in Jayanagar",
    metaDescription: "Postnatal massage, mother and baby care and expert consultations at home in Jayanagar, Bengaluru. Clear prices and inclusions. Book on WhatsApp.",
    hero: "Gentle postnatal and baby care at home in Jayanagar, alongside the family support you already have.",
    featured: ["postnatal-massage", "mother-baby-massage-combo", "maternal-nutrition", "baby-massage"],
    nearby: ["Basavanagudi", "Banashankari", "Wilson Garden", "Lakkasandra", "Tilak Nagar"],
    storyTitle: "Support that works with your family, not instead of it",
    story: [
      "If grandparents and relatives are already part of caring for your newborn, Little Heaven adds trained help for the parts that benefit from it, such as massage, feeding support and nutrition guidance, while family stays at the centre.",
      "You see what each service includes before you book, and you can add or drop services as your needs change.",
    ],
    points: [],
    faqs: [
      ["Can the whole family follow the care at home?", "Yes. Sessions happen at your home, and you are welcome to be present."],
      ["Do you serve Basavanagudi and Banashankari?", "We serve families around Jayanagar including Basavanagudi, Banashankari, Wilson Garden and Tilak Nagar. Send us your locality to confirm."],
    ],
  },
  {
    slug: "jp-nagar", name: "JP Nagar", order: ["services", "packages", "story"], style: "steps",
    metaTitle: "Baby & Mom Care at Home in JP Nagar",
    metaDescription: "Baby care, postnatal massage, yoga and nutrition consults at home in JP Nagar, Bengaluru. See prices and what is included, then book on WhatsApp.",
    hero: "Care for baby and mother at home in JP Nagar, from single sessions to full packages.",
    featured: ["postnatal-yoga-fitness", "postnatal-massage", "maternal-nutrition", "baby-bathing-hygiene"],
    nearby: ["Banashankari", "Puttenahalli", "Bannerghatta Road", "Jayanagar", "Arekere"],
    storyTitle: "Getting started in JP Nagar",
    story: ["Here is how booking works for families in JP Nagar and nearby."],
    points: ["Pick one service, or a care package, on the website", "Send your enquiry on WhatsApp with your locality", "We confirm the caregiver and time, and care begins at home"],
    faqs: [
      ["Is postnatal yoga available at home in JP Nagar?", "Yes. Postnatal Yoga and Fitness is a per-session service with gentle breathing and strength work. It starts after your doctor's go-ahead, and we ask about your delivery first."],
      ["Do you cover Banashankari and Bannerghatta Road?", "We serve families around JP Nagar including Banashankari, Puttenahalli and Bannerghatta Road. Send us your locality to confirm timing."],
    ],
  },
  {
    slug: "marathahalli", name: "Marathahalli", order: ["packages", "story", "services"], style: "stacked",
    metaTitle: "Baby & Mom Care at Home in Marathahalli",
    metaDescription: "Newborn and toddler care packages, caregivers by the hour and postnatal care at home in Marathahalli, Bengaluru. Compare and book on WhatsApp.",
    hero: "Care packages and flexible caregiver hours at home in Marathahalli.",
    featured: ["hourly-babysitting", "additional-caregiver-hours", "sensory-development-activities", "baby-massage"],
    nearby: ["Kundalahalli", "Brookefield", "Munnekolala", "Varthur Road", "Doddanekundi"],
    storyTitle: "Flexible help for working parents",
    story: [
      "If both parents work or you simply need a few hours of trusted help, hourly caregivers and add-on hours let you shape care around your day instead of the other way round.",
      "Start with a package for a baby or toddler, then add hours or sessions when you need more. We serve Marathahalli and nearby areas such as Kundalahalli and Munnekolala.",
    ],
    points: [],
    faqs: [
      ["Can I add extra caregiver hours later?", "Yes. Additional Caregiver Hours can be added to a package whenever you need more cover."],
      ["Do you serve Brookefield and Kundalahalli?", "Yes, we serve families around Marathahalli including Brookefield, Kundalahalli and Munnekolala. Message us your address to confirm."],
    ],
  },
  {
    slug: "bellandur", name: "Bellandur", order: ["story", "services", "packages"], style: "split",
    metaTitle: "Baby & Mom Care at Home in Bellandur",
    metaDescription: "Night nannies, baby massage, sensory play and postnatal care at home in Bellandur, Bengaluru. Prices and inclusions shown. Book on WhatsApp.",
    hero: "Care at home in Bellandur for newborns, toddlers and new mothers.",
    featured: ["night-nanny-support", "baby-massage-bathing-combo", "sensory-development-activities", "postnatal-massage"],
    nearby: ["Kasavanahalli", "Haralur", "Ambalipura", "Devarabeesanahalli", "Sarjapur Road"],
    storyTitle: "Apartment-friendly care, on your schedule",
    story: [
      "If you live in an apartment in Bellandur, sessions fit around your day, whether that is work calls or naps. Care happens in a room of your home, so there is nothing to set up.",
      "Choose a short session, such as a baby massage and bath combo, or a longer arrangement like night support. You decide, and we confirm the details with you.",
    ],
    points: ["Sessions fit into a room of your home", "Short sessions or night support", "Baby massage and bath combined", "Sensory play for babies"],
    faqs: [
      ["Do caregivers come to apartments in Bellandur?", "Yes. Sessions happen at your home, whether it is an apartment or a house. Share your community name and any entry instructions when you book."],
      ["Do you serve Kasavanahalli and Haralur?", "We serve families around Bellandur including Kasavanahalli, Haralur and Ambalipura. Message us to confirm timing for your address."],
    ],
  },
  {
    slug: "sarjapur-road", name: "Sarjapur Road", order: ["services", "packages", "story"], style: "stacked",
    metaTitle: "Baby & Mom Care at Home on Sarjapur Road",
    metaDescription: "Baby care, postnatal mother care, lactation support and consultations at home on Sarjapur Road, Bengaluru. See prices and book on WhatsApp.",
    hero: "Care at home along Sarjapur Road, for families who would rather not travel with a newborn.",
    featured: ["breastfeeding", "baby-massage", "night-nanny-support", "gynaecologist"],
    nearby: ["Harlur", "Kasavanahalli", "Carmelaram", "Kaikondrahalli", "Dommasandra"],
    storyTitle: "Skip the traffic with a newborn",
    story: [
      "Getting a newborn and a recovering mother to a clinic along Sarjapur Road is rarely easy. Home sessions and online consultations take that off your list.",
      "Feeding help, baby massage, night support and specialist consultations can each be booked on their own. Message us your locality, such as Harlur, Carmelaram or Kaikondrahalli, and we confirm timing.",
    ],
    points: [],
    faqs: [
      ["Can I get a consultation without travelling?", "Lactation support is available at home or online. The format for each consultation is on its service page, and you can message us to confirm for your address."],
      ["Do you serve Harlur and Carmelaram?", "We serve families along Sarjapur Road including Harlur, Kasavanahalli, Carmelaram and Kaikondrahalli. Send us your locality to confirm."],
    ],
  },
  {
    slug: "hebbal", name: "Hebbal", order: ["packages", "services", "story"], style: "steps",
    metaTitle: "Baby & Mom Care at Home in Hebbal",
    metaDescription: "Newborn care, postnatal massage, nutrition and expert consultations at home in Hebbal, Bengaluru. Compare packages and book on WhatsApp.",
    hero: "Care packages and single sessions at home in Hebbal and North Bengaluru.",
    featured: ["postnatal-massage", "baby-massage", "maternal-nutrition", "paediatrician"],
    nearby: ["Sanjay Nagar", "RT Nagar", "Kodigehalli", "Nagawara", "Manyata Tech Park"],
    storyTitle: "What a first week looks like",
    story: ["You can start with a simple plan in Hebbal and add to it as you settle in.", "Many families in Hebbal begin with one visit, such as a postnatal massage for the mother or a baby massage, and see how it feels before adding more. Every service page shows what is included and what is not, so you know what a visit covers. Anything clinical stays with your doctor."],
    points: ["Day one: a call or WhatsApp chat about your baby and your recovery", "Week one: a first session, such as baby massage or postnatal massage", "After that: add a package, hours or a consultation when you need them"],
    faqs: [
      ["Can I start small in Hebbal?", "Yes. Start with a single session and add more services or a care package whenever you like."],
      ["Do you serve RT Nagar and Sanjay Nagar?", "We serve families around Hebbal including Sanjay Nagar, RT Nagar, Kodigehalli and Nagawara. Message us to confirm timing for your address."],
    ],
  },
  {
    slug: "yelahanka", name: "Yelahanka", order: ["story", "packages", "services"], style: "split",
    metaTitle: "Baby & Mom Care at Home in Yelahanka",
    metaDescription: "Baby care, toddler care, postnatal recovery and consultations at home in Yelahanka, Bengaluru. See prices, inclusions and book on WhatsApp.",
    hero: "Baby, toddler and mother care at home in Yelahanka, with prices shown up front.",
    featured: ["baby-massage", "hourly-babysitting", "postnatal-massage", "paediatrician"],
    nearby: ["Jakkur", "Kogilu", "Attur", "Yelahanka New Town", "Sahakara Nagar"],
    storyTitle: "Clear prices and clear scope",
    story: [
      "For most parents, what matters is knowing exactly what they are paying for. Every package and service on this site lists what is included, what is not, and what it costs.",
      "Compare care packages for a newborn, an older baby or a new mother, and add services when you want them. Message us your locality and we confirm timing.",
    ],
    points: ["Inclusions and exclusions on every page", "Prices before you enquire", "Packages for newborn, toddler and mother", "Add services any time"],
    faqs: [
      ["Do you provide toddler care in Yelahanka?", "Yes. Toddler and Childcare is available as a package, and Hourly Babysitting can be booked on its own."],
      ["Do you serve Jakkur and Yelahanka New Town?", "We serve families around Yelahanka including Jakkur, Kogilu, Attur and Yelahanka New Town. Message us to confirm your address."],
    ],
  },
  {
    slug: "electronic-city", name: "Electronic City", order: ["services", "story", "packages"], style: "steps",
    metaTitle: "Baby & Mom Care at Home in Electronic City",
    metaDescription: "Caregivers, night nannies, baby massage and postnatal care at home in Electronic City, Bengaluru. See prices and book on WhatsApp.",
    hero: "Trained help at home in Electronic City, for the long days and nights with a new baby.",
    featured: ["night-nanny-support", "hourly-babysitting", "baby-massage", "postnatal-massage"],
    nearby: ["Hosur Road", "Bommasandra", "Singasandra", "Konappana Agrahara", "Begur"],
    storyTitle: "Booking help in three steps",
    story: ["You do not need to commit to a package to get started."],
    points: ["Choose a service or package and tap Enquire", "Share your locality, such as Hosur Road or Singasandra, and your preferred time", "We confirm the caregiver, and care begins at home"],
    faqs: [
      ["Can a caregiver come for just a few hours in Electronic City?", "Yes. Hourly Babysitting and Additional Caregiver Hours are booked by the hour. Message us your timing and locality and we confirm."],
      ["Do you serve Bommasandra and Hosur Road?", "We serve families around Electronic City including Hosur Road, Bommasandra and Singasandra. Message us to confirm availability for your address."],
    ],
  },
];

export const getArea = (slug) => AREA_PAGES.find((a) => a.slug === slug);
