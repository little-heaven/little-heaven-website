// Audience view of the service catalogue: three audience groups, and one research page per service.
// Every service lists who it is for (`audiences`), what is included, what is NOT included, how it works,
// and the sources behind it.
// A service that serves more than one audience appears on each of those audience pages.
//
// Source of truth: the final service catalogue (5 core packages, individual services and add-ons,
// expert consultations, coming soon). Pricing is not published yet; it is shared on enquiry.
import { SITE_URL, OPEN_CITY } from "@/lib/data";

export const AUDIENCES = [
  {
    slug: "baby",
    title: "Baby Care",
    heading: "Baby Care",
    intro: "Care for your newborn, infant or toddler: hourly and full-day care, massage and bathing, sensory play, babysitting and night support.",
    rule: "From birth to about five years.",
    faqs: [
      ["What ages do the baby services cover?", "Newborn & Infant Care is for birth to under one year, and Toddler & Childcare is for one to five years. Each service page shows who it suits."],
      ["Are the caregivers verified and trained?", "Yes. Every caregiver is ID and background verified, and trained in newborn care, hygiene and safety before placement."],
      ["How long can I book a caregiver for?", "Newborn & Infant Care is 2, 4 or 8 hours. Toddler & Childcare is 8, 10 or 24 hours. Hourly babysitting and night support can be booked separately."],
      ["Do you give medical advice for my baby?", "No. For health concerns, speak to your paediatrician. You can also book a Paediatrician consultation with us."],
    ],
  },
  {
    slug: "mom",
    title: "Mom Care",
    heading: "Mom Care",
    intro: "Recovery and wellbeing after birth: postnatal massage, yoga and fitness, physiotherapy, feeding support, nutrition and emotional wellbeing.",
    rule: "For your recovery, feeding and wellbeing.",
    faqs: [
      ["When can I start postnatal massage?", "Get your doctor's clearance first, especially after a caesarean. Timing depends on how you delivered and how you are recovering."],
      ["How many sessions can I book?", "Postnatal Mother Care can be a single session, or a package of 15 or 30 sessions."],
      ["Is it safe to exercise after birth?", "Gentle breathing and pelvic floor work can start early, as your doctor advises. Higher-intensity workouts wait for your doctor's clearance."],
      ["Where can I get support for low mood after birth?", "Book Postnatal Emotional Wellbeing support. If you feel very low or anxious, also talk to your doctor. Tele-MANAS (14416) is free. If you have thoughts of harming yourself, call 112 now."],
    ],
  },
  {
    slug: "baby-and-mom",
    title: "Baby & Mom Care",
    heading: "Baby & Mom Care",
    intro: "Care that looks after you both: baby and mom packages, a fully personalised plan, extra caregiver hours, milestone celebrations and expert consultations.",
    rule: "For both of you.",
    faqs: [
      ["What is the difference between the two packages?", "Baby and Mom Care is a ready-made 15 or 30 day package. Personalised Mother & Baby Care is built around your family, with flexible hours and a dedicated care coordinator."],
      ["Can I add expert consultations?", "Yes. Paediatrician, gynaecologist, lactation, nutrition and physiotherapy consultations can be booked on their own or added to a personalised plan."],
      ["Can I add more caregiver hours?", "Yes. Additional Caregiver Hours can be booked per hour on top of any package."],
      ["When will workshops and essentials launch?", "Parent & Baby Workshops and Mom & Baby Essentials are coming soon. Message us and we'll let you know as soon as they are ready."],
    ],
  },
];

const SRC = {
  aapSleep: ["AAP: A parent's guide to safe sleep", "https://www.healthychildren.org/English/ages-stages/baby/sleep/Pages/A-Parents-Guide-to-Safe-Sleep.aspx"],
  whoU5: ["WHO: Guidelines on physical activity, sedentary behaviour and sleep for children under 5", "https://www.who.int/publications/i/item/guidelines-on-physical-activity-sedentary-behaviour-and-sleep-for-children-under-5-years-of-age"],
  whoPost: ["WHO: Quality care in the first weeks after childbirth (2022)", "https://www.who.int/news/item/30-03-2022-who-urges-quality-care-for-women-and-newborns-in-critical-first-weeks-after-childbirth"],
  whoMental: ["WHO: Maternal mental health", "https://www.who.int/teams/mental-health-and-substance-use/promotion-prevention/maternal-mental-health"],
  whoFeed: ["WHO: Infant and young child feeding", "https://www.who.int/News-Room/Fact-Sheets/Detail/Infant-and-Young-Child-Feeding"],
  whoComp: ["WHO: Complementary feeding guideline", "https://www.who.int/publications/i/item/9789240081864"],
  unicef: ["UNICEF: Early stimulation and learning", "https://www.unicef.org/zimbabwe/stories/development-young-child-stimulation-and-early-learning-make-world-difference"],
  headStart: ["Head Start: Playful learning environments for infants and toddlers", "https://headstart.gov/publication/playful-fun-learning-environments-infants-toddlers"],
  oecd: ["OECD: Quality early childhood education", "https://www.oecd.org/en/publications/quality-early-childhood-education_cd5ca149-en/full-report/component-2.html"],
  cdc: ["CDC: Developmental milestones", "https://www.cdc.gov/ncbddd/actearly/milestones/"],
  betterHealth: ["Better Health Channel: Postnatal exercise", "https://betterhealth.vic.gov.au/health/healthyliving/postnatal-exercise"],
};

// Service entry fields:
// slug, title, audiences[], status ("available" | "soon"), short, ages (optional), price (text),
// included[], excluded[], how[], care (optional safety note),
// sources[ [title, url] ], faqs[ [q, a] ]
const P = "Pricing on enquiry";
const NOMED = "Medical diagnosis or treatment. Please see your doctor for any health concern.";
const hows = {
  care: ["Tell us your needs on a quick call or WhatsApp", "We match a verified, trained caregiver to your family", "Start the care, with a care coordinator a message away"],
  session: ["Share a few details on WhatsApp or the form", "We confirm the time and the specialist", "The session happens at home or online, as agreed"],
  consult: ["Send an enquiry with your concern and preferred time", "We match you to the right expert and confirm the slot", "Consult online or at home, then receive a short written summary"],
};
const NEW = [
  /* ---------- Core care packages ---------- */
  {
    slug: "newborn-infant-care", title: "Newborn & Infant Care", kind: "package", photo: "nanny-care",
    audiences: ["baby"], status: "available", ages: "Birth to under 1 year", price: P,
    short: "Hourly care for your newborn or infant by a trained caregiver, in blocks of 2, 4 or 8 hours.",
    duration: "2, 4 or 8 hours",
    included: ["Newborn care assistance", "Baby massage", "Baby bathing", "Feeding assistance and burping", "Diaper changing and hygiene care", "Baby skin care", "Sleep routine assistance", "Sensory development activities"],
    excluded: [NOMED, "Overnight care. See Night Nanny Support.", "Cooking, housekeeping or care for other children"],
    how: hows.care,
    care: "Always follow safe sleep guidance: baby on the back, on a firm flat surface, with nothing loose in the cot.",
    sources: [SRC.aapSleep, SRC.whoPost],
    faqs: [["How long is a booking?", "You choose a 2, 4 or 8 hour block."], ["Are the caregivers verified?", "Yes. Every caregiver is ID and background verified, and trained in newborn care, hygiene and safety."]],
  },
  {
    slug: "toddler-childcare", title: "Toddler & Childcare", kind: "package", photo: "toddler-programmes",
    audiences: ["baby"], status: "available", ages: "1 to 5 years", price: P,
    short: "Full-day care with a dedicated caregiver, with play, learning and a steady daily routine.",
    duration: "8, 10 or 24 hours",
    included: ["Dedicated caregiver", "Feeding assistance", "Personal hygiene care", "Supervised play", "Sensory and cognitive development", "Arts and creative activities", "Speech and communication activities", "Nap and daily routine management"],
    excluded: [NOMED, "Tuition, coaching or school-run transport", "Cooking for the family or housekeeping"],
    how: hows.care,
    sources: [SRC.whoU5, SRC.unicef],
    faqs: [["What hours can I book?", "Full-day care of 8, 10 or 24 hours."], ["Will my child have a regular caregiver?", "Yes. A dedicated caregiver follows your child's routine."]],
  },
  {
    slug: "postnatal-mother-care", title: "Postnatal Mother Care", kind: "package", photo: "postnatal-massage",
    audiences: ["mom"], status: "available", price: P,
    short: "A complete recovery package for you: massage, gentle fitness, feeding support, nutrition and emotional wellbeing.",
    duration: "Single session, 15 or 30 sessions",
    included: ["Postpartum recovery support", "Postnatal massage", "Postnatal yoga and fitness", "Relaxation and breathing exercises", "Breastfeeding and lactation support", "Maternal nutrition guidance", "Mental wellness, mood swing support and stress management", "Mom bath assistance"],
    excluded: [NOMED, "Prescribing medicines or supplements", "Emergency care. In an emergency call 112."],
    how: hows.session,
    care: "Get your doctor's clearance before massage or exercise, especially after a caesarean.",
    sources: [SRC.whoPost, SRC.betterHealth],
    faqs: [["How many sessions can I book?", "A single session, or a package of 15 or 30 sessions."], ["When can I start?", "Once your doctor says it is safe, which depends on how you delivered and how you are recovering."]],
  },
  {
    slug: "baby-and-mom-care", title: "Baby and Mom Care", kind: "package", photo: "family-support",
    audiences: ["baby-and-mom"], status: "available", price: P,
    short: "Care for newborn and mother together, for the first weeks at home.",
    duration: "15 or 30 days",
    included: ["Newborn and infant care", "Baby massage and bathing", "Feeding and hygiene assistance", "Postpartum recovery support", "Postnatal mother massage", "Breastfeeding support"],
    excluded: [NOMED, "Cooking, housekeeping or care for other children", "Emergency care. In an emergency call 112."],
    how: hows.care,
    care: "Always follow safe sleep guidance for your baby, and check with your doctor before starting massage after birth.",
    sources: [SRC.whoPost, SRC.whoFeed],
    faqs: [["How long is the package?", "You can choose 15 or 30 days."], ["Can I customise it?", "For a plan built around you, see Personalised Mother & Baby Care."]],
  },
  {
    slug: "personalised-mother-baby-care", title: "Personalised Mother & Baby Care", kind: "package", photo: "parent-baby-workshops",
    audiences: ["baby-and-mom"], status: "available", price: P,
    short: "A care plan built around your family, with flexible hours and a dedicated care coordinator.",
    duration: "Customised duration",
    included: ["Customised baby care", "Customised mother care", "Flexible caregiver hours", "Baby developmental activities", "Maternal wellness sessions", "Expert consultations as selected", "Dedicated care coordinator"],
    excluded: [NOMED, "Services you have not selected in your plan", "Emergency care. In an emergency call 112."],
    how: ["Tell us what you need and for how long", "Your care coordinator builds a plan and shares it with you", "Care starts, and we adjust as your needs change"],
    sources: [SRC.whoPost],
    faqs: [["How long can the plan run?", "As long as you need. The duration is set when we build your plan."], ["Can I include expert consultations?", "Yes. Choose the experts you want and we schedule them within your plan."]],
  },

  /* ---------- Baby Care: individual services ---------- */
  {
    slug: "baby-bathing-hygiene", title: "Baby Bathing & Hygiene Care", kind: "service", photo: "baby-hydrotherapy",
    audiences: ["baby"], status: "available", price: P, booking: "Per session",
    short: "A trained caregiver bathes your baby and handles everyday hygiene, with tips you can reuse.",
    included: ["A gentle bath suited to your baby's age", "Cord, skin and nappy-area care", "Dressing and a clean-up of the bath area", "Simple hygiene tips for between visits"],
    excluded: [NOMED, "Treating rashes or skin conditions", "Laundry or housekeeping"],
    how: hows.session,
    care: "Never leave a baby alone in or near water, even for a moment.",
    sources: [SRC.whoPost],
  },
  {
    slug: "baby-massage-bathing-combo", title: "Baby Massage & Bathing Combo", kind: "service", photo: "baby-massage",
    audiences: ["baby"], status: "available", price: P, booking: "Per session",
    short: "A gentle massage followed by a warm bath, in one visit.",
    included: ["Massage with strokes suited to your baby's age", "A warm bath straight after", "Dressing and skin care", "Notes so you can repeat it at home"],
    excluded: [NOMED, "Massage when your baby is unwell, feverish or has a skin infection, unless your doctor agrees"],
    how: hows.session,
    care: "Stop if your baby seems distressed, and check with your paediatrician about any health concern.",
    sources: [SRC.aapSleep],
  },
  {
    slug: "hourly-babysitting", title: "Hourly Babysitting", kind: "service", photo: "nanny-care",
    audiences: ["baby"], status: "available", price: P, booking: "Per hour",
    short: "A trained, verified caregiver for the hours you need, whether you are working, resting or out.",
    included: ["A verified and trained caregiver", "Feeding, nappy changes and settling", "Supervised, age-suitable play", "A short handover note after each booking"],
    excluded: [NOMED, "Housekeeping, cooking or care for other children unless agreed", "Overnight care. See Night Nanny Support."],
    how: hows.care,
    sources: [SRC.whoU5],
  },
  {
    slug: "sensory-development-activities", title: "Sensory Development Activities", kind: "service", photo: "cognitive-play",
    audiences: ["baby"], status: "available", price: P, booking: "Per session",
    short: "Play sessions with textures, sounds, colours and movement that suit your baby's age.",
    included: ["Age-suited sensory play led by a trained caregiver", "Simple activities for you to repeat at home", "Gentle observation notes on what your baby enjoys"],
    excluded: ["Developmental assessment or therapy. Speak to your paediatrician if you have a concern.", "Toys and materials to keep"],
    how: hows.session,
    sources: [SRC.unicef, SRC.cdc],
  },
  {
    slug: "night-nanny-support", title: "Night Nanny Support", kind: "service", photo: "baby-sleep-consult",
    audiences: ["baby"], status: "available", price: P, booking: "Per night",
    short: "A trained night nanny handles feeds, nappies and settling, so you can sleep.",
    included: ["Overnight care at your home", "Night feeds, burping and nappy changes", "Settling your baby back to sleep", "A morning handover note"],
    excluded: [NOMED, "Housekeeping or care for other children", "Breastfeeding on your behalf. We bring your baby to you for feeds."],
    how: hows.care,
    care: "Always follow safe sleep guidance: baby on the back, on a firm flat surface, with nothing loose in the cot.",
    sources: [SRC.aapSleep],
  },

  /* ---------- Mom Care: individual services ---------- */
  {
    slug: "postnatal-yoga-fitness", title: "Postnatal Yoga & Fitness", kind: "service", photo: "postnatal-movement",
    audiences: ["mom"], status: "available", price: P, booking: "Per session",
    short: "Gentle yoga, breathing and strength work to rebuild your body after birth.",
    included: ["A session planned around how you delivered and how you feel", "Breathing, posture and core-safe movement", "Light strength and stretching", "A short routine to repeat at home"],
    excluded: [NOMED, "High-intensity training before your doctor clears you", "Equipment to keep"],
    how: hows.session,
    care: "Get your doctor's clearance first, especially after a caesarean. Stop if you feel pain, dizziness or heavy bleeding.",
    sources: [SRC.betterHealth, SRC.whoPost],
  },
  {
    slug: "postpartum-physiotherapy", title: "Postpartum Physiotherapy", kind: "service", photo: "postnatal-movement",
    audiences: ["mom"], status: "available", price: P, booking: "Per consultation",
    short: "A physiotherapist assesses your recovery and guides you on pelvic floor, back and core strength.",
    included: ["An assessment of your recovery", "Pelvic floor and core guidance", "Help with back, posture or pain after birth", "A home exercise plan"],
    excluded: [NOMED, "Surgery, medicines or scans", "Emergency care. In an emergency call 112."],
    how: hows.consult,
    care: "Seek medical care for heavy bleeding, fever, severe pain or leaking that does not improve.",
    sources: [SRC.betterHealth],
  },

  /* ---------- Baby & Mom Care: individual services ---------- */
  {
    slug: "mother-baby-massage-combo", title: "Mother & Baby Massage Combo", kind: "service", photo: "postnatal-massage",
    audiences: ["baby-and-mom"], status: "available", price: P, booking: "Per visit",
    short: "Postnatal massage for you and a gentle massage for your baby, in one home visit.",
    included: ["Postnatal massage for mom", "Gentle massage for baby", "Guidance on repeating the strokes at home"],
    excluded: [NOMED, "Massage when either of you is unwell, or without your doctor's clearance after a caesarean"],
    how: hows.session,
    care: "Get your doctor's clearance first, especially after a caesarean. Stop if your baby seems distressed.",
    sources: [SRC.whoPost, SRC.aapSleep],
  },
  {
    slug: "additional-caregiver-hours", title: "Additional Caregiver Hours", kind: "service", photo: "family-support",
    audiences: ["baby-and-mom"], status: "available", price: P, booking: "Per hour",
    short: "Extra caregiver hours on top of any care package, whenever you need more help.",
    included: ["A verified, trained caregiver for the extra hours", "Baby care and support for mom, as your plan needs", "Booked on top of an existing care package"],
    excluded: [NOMED, "Housekeeping or care for other children unless agreed"],
    how: ["Tell us the extra hours you need", "We confirm a caregiver, ideally the one already caring for you", "The extra hours are added to your plan"],
    sources: [SRC.whoPost],
  },

  {
    slug: "maternal-nutrition", title: "Maternal Nutrition Consultation", kind: "service", photo: "nutrition",
    audiences: ["mom"], status: "available", price: P, booking: "Per consultation",
    short: "Diet guidance for your recovery and breastfeeding, in a one-to-one consultation.",
    included: ["A one-to-one consultation with a nutrition expert, online or at home", "Diet for your recovery and breastfeeding", "Written meal ideas and a follow-up"],
    excluded: ["Prescribed medicines or supplements. See your doctor.", "Treatment of diabetes or other medical conditions. Diet guidance works alongside your doctor's plan.", "Ongoing meal delivery or cooking"],
    how: hows.consult, sources: [SRC.whoFeed, SRC.whoPost],
    faqs: [["Is this a dietitian?", "The consultation gives nutrition guidance. For medical diet needs, your doctor or a registered dietitian should lead."]],
  },

  /* ---------- Expert consultations ---------- */
  ...[
    ["paediatrician", "Paediatrician", ["baby", "baby-and-mom"], "online-consult", "Talk to a paediatrician about your baby's health, growth, feeding and development.", ["A consultation with a paediatrician", "Advice on growth, feeding, sleep and development", "Follow-up advice on what to watch for"]],
    ["gynaecologist", "Gynaecologist", ["mom", "baby-and-mom"], "online-consult", "Talk to a gynaecologist about your recovery and health after birth.", ["A consultation with a gynaecologist", "Advice on postpartum recovery and health", "Guidance on when to visit a clinic"]],
    ["lactation-consultant", "Lactation Consultant", ["mom", "baby-and-mom"], "breastfeeding", "One-to-one guidance on latch, milk supply and feeding challenges.", ["A consultation with a lactation consultant", "Latch, positioning and supply guidance", "Help with painful feeding and pumping"]],
    ["nutritionist", "Mother & Child Nutritionist", ["mom", "baby", "baby-and-mom"], "nutrition", "Diet guidance for mom's recovery and breastfeeding, and for baby's feeding stage.", ["A consultation with a nutrition expert", "Diet for mom's recovery and breastfeeding", "Feeding-stage guidance for baby, including starting solids", "Written meal ideas"]],
    ["physiotherapist", "Physiotherapist", ["mom"], "postnatal-movement", "Expert physiotherapy guidance on pain, posture and strength after birth.", ["A consultation with a physiotherapist", "Assessment of pain, posture and core strength", "A simple exercise plan"]],
  ].map(([slug, title, audiences, photo, short, included]) => ({
    slug, title, kind: "expert", photo, audiences, status: "available", price: P, booking: "Per consultation", short, included,
    excluded: ["Emergency care. In an emergency call 112.", "Prescriptions or tests unless the expert advises them in the consultation", "Replacing your own doctor's ongoing care"],
    how: hows.consult, sources: [SRC.whoPost],
  })),
];

export const SERVICES = [
  /* ---- Retained pages (content reviewed earlier) ---- */
  {
    slug: "baby-massage",
    title: "Baby Massage",
    audiences: ["baby"],
    status: "available",
    kind: "service",
    booking: "Per session",
    short: "Gentle infant massage, with simple techniques you can keep up at home.",
    price: "Pricing on enquiry",
    included: [
      "Demonstration of gentle massage strokes suited to your baby's age",
      "Guidance on when and how long to massage",
      "Notes or a short video to practise at home",
      "A follow-up check on what is working",
    ],
    excluded: [
      "Diagnosing reflux, colic or any medical condition. Please see your paediatrician for these.",
      "Massage while your baby is unwell, feverish, has a skin infection or rash, or soon after vaccinations or surgery, unless your doctor agrees",
    ],
    how: ["Share your baby's age and any concerns", "First visit at home: massage demonstration", "Practise together, then follow-up visits if you need them"],
    care: "Stop if your baby seems distressed, and check with your paediatrician about any health concern.",
    sources: [SRC.aapSleep, SRC.whoU5],
    faqs: [
      ["What age can my baby start massage?", "Most providers start from birth, but check with your paediatrician first, especially for a premature baby or after a procedure."],
      ["Does massage help my baby sleep?", "It can make a bedtime routine feel calmer. It is not a treatment for sleep problems. If sleep is a worry, talk to your paediatrician or book Night Nanny Support."],
    ],
  },
  {
    slug: "baby-hydrotherapy",
    title: "Baby Hydrotherapy",
    audiences: ["baby"],
    status: "available",
    kind: "service",
    booking: "Per session",
    short: "Gentle, guided warm-water sessions that support relaxation, sleep and early movement, after safety checks.",
    ages: "Start only with your paediatrician's go-ahead",
    price: "Pricing on enquiry",
    included: [
      "A warm-water session led by a trained practitioner",
      "Gentle movement and massage in the water",
      "A check that your baby is well before the session",
      "Water kept clean and at a comfortable temperature",
      "After-session care tips for you to follow",
    ],
    excluded: [
      "Medical treatment or therapy for any condition",
      "Sessions for babies with a health concern, recent illness, an open wound or an unhealed cord stump, unless the paediatrician approves",
      "Sessions for babies younger than 6 weeks (our proposed minimum, pending paediatric review)",
      "Unsupervised bathing in a pool or tub. A baby is never left alone in water.",
    ],
    how: [
      "Get your paediatrician's go-ahead",
      "Assessment with our practitioner",
      "Guided session, at home where equipment allows, or at a partner centre",
      "A short plan for the days after",
    ],
    care: "Water safety comes first. Never leave a baby alone in water, even for a moment.",
    sources: [SRC.whoU5, SRC.aapSleep],
    faqs: [
      ["Is baby hydrotherapy safe?", "Sessions are guided by trained practitioners and paced to your baby. Check with your paediatrician before booking, especially for a young or unwell baby."],
      ["Can I book it on its own?", "Yes. It can be booked on its own, or added to a care package."],
    ],
  },
  {
    slug: "postnatal-massage",
    title: "Postnatal Massage",
    audiences: ["mom"],
    status: "available",
    kind: "service",
    booking: "Per session",
    short: "Hands-on postnatal massage at home, to ease tension and support recovery after delivery.",
    price: "Pricing on enquiry",
    included: [
      "Postnatal massage by a trained therapist at home",
      "Gentle techniques paced to your recovery",
      "Advice on rest, posture and positioning",
      "Option to add it to a care package",
    ],
    excluded: [
      "Medical treatment or wound care. Caesarean and perineal wounds need your doctor's check first.",
      "Massage without your doctor's clearance after complications such as high blood pressure, blood clots or infection",
      "Treatment of any medical condition. See your doctor.",
    ],
    how: ["Share your delivery type and your doctor's clearance", "Therapist assessment and consent", "A session at home, timed to your needs", "Follow-up if you need it"],
    care: "Get your doctor's clearance before massage, especially after a caesarean or if you have a medical condition.",
    sources: [SRC.whoPost],
    faqs: [
      ["When can I start postnatal massage?", "Ask your doctor first. Timing depends on how you delivered and how you're recovering."],
      ["Can I book it on its own?", "Yes. It can be booked alone, or added to a care package."],
    ],
  },
  {
    slug: "breastfeeding",
    title: "Breastfeeding & Lactation Support",
    audiences: ["mom"],
    status: "available",
    kind: "service",
    booking: "Per consultation",
    short: "One-to-one help with latch, positioning, milk supply and painful feeding, at home or online.",
    price: "Pricing on enquiry",
    included: [
      "Latch and positioning assessment",
      "Help with milk supply concerns",
      "Guidance on painful feeding and nipple care",
      "Pumping and bottle tips, if needed",
      "Written tips and a follow-up",
    ],
    excluded: [
      "Diagnosis or treatment of infections such as mastitis. See your doctor.",
      "Prescribing medicines or supplements",
      "Medical concerns about your baby's weight or health. A paediatrician handles those.",
    ],
    how: ["Book a home or online session", "Share your feeding history and any medicines you take", "Agree a plan and a follow-up"],
    care: "Seek medical care at once for fever, a red painful breast, or a baby who is not feeding well or losing weight.",
    sources: [SRC.whoFeed],
    faqs: [
      ["Do you give medical advice?", "Our support is practical feeding guidance. For infection, pain or medical concerns, see your doctor."],
      ["Do you help with pumping?", "Yes, with tips on pumping and bottle feeding, if that is part of your plan."],
    ],
  },
  {
    slug: "postnatal-emotional",
    title: "Postnatal Emotional Wellbeing",
    audiences: ["mom"],
    status: "available",
    kind: "service",
    booking: "Per consultation",
    short: "Confidential check-ins and support for the emotional side of new parenthood. Being confirmed before launch.",
    price: "Pricing on enquiry",
    included: [
      "A confidential one-to-one check-in with a qualified counsellor (proposed)",
      "A referral to a psychiatrist or doctor when needed (proposed)",
      "Peer support circles, where available (proposed)",
    ],
    excluded: [
      "Emergency care. In an emergency call 112, or contact Tele-MANAS on 14416.",
      "Diagnosis or medication",
      "Replacing your doctor's care",
    ],
    how: ["Register your interest with us", "We confirm the service and the counsellors", "You're contacted when it launches"],
    care: "If you have thoughts of harming yourself or your baby, get help now: call 112 or go to the nearest hospital.",
    sources: [SRC.whoMental],
    faqs: [
      ["Is this available now?", "Not yet. It's coming soon. Register your interest with us on WhatsApp."],
      ["Can it replace my doctor?", "No. It supports your wellbeing alongside your doctor's care."],
    ],
  },
  {
    slug: "parent-baby-workshops",
    title: "Parent & Baby Workshops",
    audiences: ["baby-and-mom"],
    status: "soon",
    kind: "soon",
    short: "Hands-on sessions led by experts on the questions parents ask most: newborn care, first aid, feeding and play.",
    price: "Coming soon",
    included: [
      "Hands-on sessions led by experts",
      "Topics such as newborn care, baby first aid, feeding and play",
      "Small groups where questions are welcome",
      "Take-home notes",
    ],
    excluded: [
      "Medical training or certification",
      "Supervised childcare during the session. Parents attend with the baby.",
      "Travel to the venue",
    ],
    how: ["Pick a workshop topic and date", "Book your place", "Attend with your baby and receive take-home notes"],
    sources: [SRC.cdc, SRC.whoPost],
    faqs: [
      ["Do I need experience?", "No. The workshops are for first-time and experienced parents alike."],
      ["Does this replace a first aid course?", "It is an introduction. A certified first aid course is a fuller training."],
    ],
  },
  {
    slug: "milestones",
    title: "Milestone Celebrations",
    audiences: ["baby-and-mom"],
    status: "available",
    kind: "service",
    booking: "Per event",
    short: "Help planning and hosting the little milestones that matter, simply and without stress.",
    price: "Pricing on enquiry",
    included: [
      "Planning help for first-month, six-month and first-year milestones",
      "Simple venue and décor ideas",
      "Referrals to trusted vendors such as caterers and photographers",
    ],
    excluded: [
      "Paying vendors on your behalf",
      "Large-scale event management",
      "Gift products (see Mom & Baby Essentials when it launches)",
    ],
    how: ["Tell us the milestone and the guest list", "We propose a simple plan and vendors", "We help you on the day"],
   
    sources: [SRC.cdc],
    faqs: [
      ["Can you plan a party at home?", "Yes. Home celebrations are simple to arrange and we can help."],
      ["Who pays for vendors?", "You pay them directly. We help you choose and coordinate."],
    ],
  },
  {
    slug: "essentials",
    title: "Mom & Baby Essentials",
    audiences: ["baby-and-mom"],
    status: "soon",
    kind: "soon",
    short: "A carefully selected range of trusted products for mothers and babies. Coming soon.",
    price: "Coming soon",
    included: [
      "A curated range of trusted products (planned)",
      "Clear information on what each product is for (planned)",
    ],
    excluded: [
      "Medical devices or medicines",
      "Products that are not yet selected or launched",
    ],
    how: ["Register your interest on WhatsApp", "We notify you when the range launches"],
   
    sources: [SRC.aapSleep],
    faqs: [
      ["When will it launch?", "It's coming soon. Message us and we'll let you know as soon as it's ready."],
      ["Will every product be medically checked?", "We aim to select products carefully. Always check the label and speak to your doctor about your baby's needs."],
    ],
  },
  /* ---- Catalogue entries ---- */
  ...NEW,
  // Coming soon: Parent & Baby Workshops, Mom & Baby Essentials (above)
];

// Short labels for the sub-navigation buttons.
export const NAV_LABEL = { baby: "Baby Care", mom: "Mom Care", "baby-and-mom": "Baby & Mom Care" };

// Photos live in public/images/services/<name>.jpg (credits in public/images/CREDITS.md).
// A service uses its own `photo` name, or its slug when none is set.
const PHOTO_ALT = {
  "nanny-care": "A caregiver gently tending a newborn in a cot",
  "baby-massage": "Hands gently massaging a baby's hand",
  "baby-hydrotherapy": "A happy baby sitting in a white bathtub",
  "baby-sleep-consult": "A sleeping baby in a white cot",
  "cognitive-play": "A baby exploring a colourful shape-sorter toy",
  "toddler-programmes": "Toddlers playing together in a bright playroom",
  "postnatal-massage": "A woman resting under a towel at a calm spa",
  breastfeeding: "A mother breastfeeding her baby outdoors",
  "postnatal-movement": "A mother stretching at home with her daughter",
  "postnatal-emotional": "A mother and child by a window in soft light",
  nutrition: "A fresh bowl of fruit and vegetables",
  "online-consult": "A doctor on a video consultation at a laptop",
  "parent-baby-workshops": "A father playing with his baby on the floor",
  "family-support": "A grandmother embracing a young mother at home",
  milestones: "A baby with a first birthday cake",
  essentials: "Natural baby care products in a woven basket",
};
export const servicePhoto = (slug) => {
  const s = SERVICES.find((x) => x.slug === slug);
  const name = s?.photo || slug;
  return PHOTO_ALT[name] ? { src: `/images/services/${name}.jpg`, alt: PHOTO_ALT[name] } : null;
};

// No prices are published yet: the final catalogue lists services and booking types only. Add entries
// here as { amount, unit } (or { text }) once prices are confirmed, and they appear on the pages automatically.
const PRICE_FROM = {};
export const priceFrom = (slug) => {
  const p = PRICE_FROM[slug];
  if (!p) return null;
  return p.text ? { text: p.text } : { value: "₹" + p.amount.toLocaleString("en-IN"), unit: p.unit };
};

export const getService = (slug) => SERVICES.find((s) => s.slug === slug);
export const getAudience = (slug) => AUDIENCES.find((a) => a.slug === slug);
export const KIND_LABEL = { package: "Core care packages", service: "Individual services & add-ons", expert: "Expert consultations", soon: "Coming soon" };
const KIND_ORDER = ["package", "service", "expert", "soon"];
export const servicesFor = (audience) =>
  SERVICES.filter((s) => s.audiences.includes(audience)).sort((a, b) => KIND_ORDER.indexOf(a.kind) - KIND_ORDER.indexOf(b.kind));

// Browser title for a service page: adds the city when it fits the ~60 character search-result limit.
export const serviceTitle = (s) => (`${s.title} in Bengaluru`.length <= 58 ? `${s.title} in Bengaluru` : s.title);

export const serviceLd = (s) => ({
  "@context": "https://schema.org",
  "@type": "Service",
  name: s.title,
  description: s.short,
  serviceType: s.title,
  audience: s.audiences.map((a) => ({ "@type": "PeopleAudience", audienceType: getAudience(a).title })),
  provider: { "@type": "Organization", name: "Little Heaven", url: SITE_URL },
  areaServed: { "@type": "City", name: OPEN_CITY },
  url: `${SITE_URL}/guide/${s.slug}`,
});

// What a visitor can do with a service:
//   "enquire" every available service starts with a quick conversation (pricing is shared on enquiry)
//   "notify"  coming soon
export const actionOf = (s) => (s.status === "soon" ? "notify" : "enquire");
export const ACTION_LABEL = { enquire: "ENQUIRE NOW", notify: "NOTIFY ME" };
export const planOf = (s) => s.title;

// Booking-form options: care group -> services. Each service keeps one name everywhere.
export const enquiryOptions = AUDIENCES.map((a) => ({
  slug: a.slug,
  title: a.title,
  items: servicesFor(a.slug).map((s) =>
    s.status === "soon"
      ? { label: `${s.title} (notify me when it launches)`, value: s.title, action: "enquire" }
      : { label: s.title, value: s.title, action: "enquire" }
  ),
}));
