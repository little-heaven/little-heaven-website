// Extra page content per service category: sourced "good to know" facts and FAQs.
// Facts are short paraphrases of public guidance; each links to its source.
// Add a new category's content here using the same slug as in lib/data.js.

const S = {
  aapSleep: ["AAP – Safe sleep", "https://www.healthychildren.org/English/ages-stages/baby/sleep/Pages/A-Parents-Guide-to-Safe-Sleep.aspx"],
  whoUnder5: ["WHO – Guidelines for children under 5", "https://www.who.int/publications/i/item/guidelines-on-physical-activity-sedentary-behaviour-and-sleep-for-children-under-5-years-of-age"],
  whoPlay: ["WHO – Sit less, play more", "https://www.who.int/news/item/24-04-2019-to-grow-up-healthy-children-need-to-sit-less-and-play-more"],
  whoPostnatal2022: ["WHO – Postnatal care, 2022", "https://www.who.int/news/item/30-03-2022-who-urges-quality-care-for-women-and-newborns-in-critical-first-weeks-after-childbirth"],
  whoPostnatal2013: ["WHO – Postnatal care recommendations", "https://www.ncbi.nlm.nih.gov/books/NBK190090/"],
  whoMental: ["WHO – Maternal mental health", "https://www.who.int/teams/mental-health-and-substance-use/promotion-prevention/maternal-mental-health"],
  whoFeeding: ["WHO – Infant and young child feeding", "https://www.who.int/News-Room/Fact-Sheets/Detail/Infant-and-Young-Child-Feeding"],
  whoComplementary: ["WHO – Complementary feeding guideline", "https://www.who.int/publications/i/item/9789240081864"],
  cdc: ["CDC – Developmental milestones", "https://www.cdc.gov/ncbddd/actearly/milestones/"],
  unicef: ["UNICEF – Stimulation and early learning", "https://www.unicef.org/zimbabwe/stories/development-young-child-stimulation-and-early-learning-make-world-difference"],
  headStart: ["Head Start – Playful learning", "https://headstart.gov/publication/playful-fun-learning-environments-infants-toddlers"],
  oecd: ["OECD – Quality early childhood education", "https://www.oecd.org/en/publications/quality-early-childhood-education_cd5ca149-en/full-report/component-2.html"],
  hopkins: ["Johns Hopkins – Youth sport specialization", "https://www.hopkinsmedicine.org/health/conditions-and-diseases/sports-injuries/youth-sport-specialization"],
  aapSports: ["AAP – Organized sports, 2019", "https://www.aap.org/en/news-room/news-releases/aap/2019/aap-encourages-organized-sports-for-the-fun-of-it/"],
  scotPeer: ["Scottish Government – Peer support evidence review", "https://www.gov.scot/publications/peer-support-perinatal-mental-health-review-evidence-provision-scotland-internship-project-report/pages/2"],
};
const f = (title, text, src) => ({ title, text, src: S[src] });

export const content = {
  "baby-care": {
    factsTitle: "Good to know for the early months",
    facts: [
      f("Back to sleep, every sleep", "The American Academy of Pediatrics advises placing babies on their backs for every nap and night, on a firm, flat surface with no soft bedding, sharing a room but not a bed.", "aapSleep"),
      f("Tummy time", "WHO suggests babies who aren't yet mobile get at least 30 minutes of tummy time spread through the day, while awake and watched.", "whoUnder5"),
      f("Not too long in a seat", "WHO advises against keeping infants strapped in a pram, high chair or carrier for more than an hour at a time, and no screen time under the age of one.", "whoUnder5"),
      f("Delay the first bath", "WHO recommends waiting at least 24 hours after birth for a newborn's first bath (and no sooner than 6 hours if a full day isn't possible).", "whoPostnatal2013"),
    ],
    faqs: [
      ["How much does a nanny cost in Bangalore with Little Heaven?", "You can try a nanny first: a 4-day trial is ₹3,499 for a Day Nanny or ₹4,999 for a 24-hr Nanny. After the trial you choose a care package, which we quote based on your needs."],
      ["What's the difference between the Day and 24-hr nanny?", "The Day nanny covers daytime care of up to 8–10 hours. The 24-hr nanny provides round-the-clock care, including night feeds and settling."],
      ["Is baby hydrotherapy safe?", "Sessions are guided by trained practitioners and paced to your baby. If your baby has any health condition, please check with your paediatrician first."],
      ["Can I book hydrotherapy without a nanny package?", "Yes. It can be booked on its own, or as part of Package 3."],
    ],
  },
  "mother-wellness": {
    factsTitle: "Good to know after birth",
    facts: [
      f("Check-ins matter", "WHO recommends a first postnatal check within 24 hours of birth, and at least three more check-ups for mother and baby in the first six weeks.", "whoPostnatal2022"),
      f("Mood is part of recovery", "WHO estimates about 13% of women who have just given birth experience a mental health condition, most often depression, and the figure is higher in developing countries. Talking to a doctor or someone you trust early helps.", "whoMental"),
      f("Feeding support", "WHO recommends starting breastfeeding within the first hour, feeding only breast milk for six months, and continuing alongside food up to two years or beyond.", "whoFeeding"),
    ],
    faqs: [
      ["Can I book mother care without a nanny?", "Yes. Postnatal care and massage, breastfeeding guidance and gentle movement sessions can be booked on their own."],
      ["Do you replace my doctor's postnatal check-ups?", "No. Our services support your recovery at home alongside, never instead of, your doctor's care. If you feel unwell, please contact your doctor."],
    ],
  },
  "play-and-learning": {
    factsTitle: "Why play-led learning works",
    facts: [
      f("Children learn through play", "UNICEF describes play as a critical way young children learn, supporting their intellectual, social, emotional and physical development together.", "unicef"),
      f("Guided play", "Head Start's research summary notes that play started and shaped by an adult, with the child as independent as possible, tends to maximise learning, and that letting children choose improves focus.", "headStart"),
      f("Move more, sit less", "WHO suggests 3–4 year olds get around 60 minutes of active play a day.", "whoUnder5"),
      f("Screens, gently", "WHO advises no screen time for under-1s, none recommended at one, and no more than an hour at two (less is better).", "whoUnder5"),
    ],
    milestones: {
      title: "Milestone check-ins",
      text: "The CDC publishes free checklists at these ages. Milestones are things most children (75% or more) can do by a given age. They are not a diagnosis, so if you have any concern, talk to your child's doctor. For babies born more than 3 weeks early, use their corrected age.",
      ages: ["2 months", "4 months", "6 months", "9 months", "1 year", "15 months", "18 months", "2 years", "30 months", "3 years", "4 years", "5 years"],
      src: S.cdc,
    },
    faqs: [
      ["What ages are the programmes for?", "Sessions are age-appropriate, from babies through toddlers to school-readiness. Tell us your child's age and we'll suggest what fits."],
      ["Do parents join in?", "Often, yes. Many sessions are parent-and-child friendly, and we share simple ideas you can use at home."],
    ],
  },
  consultations: {
    factsTitle: "Making the most of a consultation",
    facts: [
      f("Postnatal care visits", "WHO recommends home visits in the first week after birth, with further check-ups across the first six weeks.", "whoPostnatal2013"),
      f("Starting solids at six months", "WHO's guideline is to begin complementary foods at 6 months while continuing to breastfeed, with a varied diet (including meat, fish or eggs daily) and no sweetened milks for 6–23 months.", "whoComplementary"),
      f("Developmental screening", "The CDC notes general developmental screening is recommended at 9, 18 and 30 months, and autism screening at 18 and 24 months.", "cdc"),
    ],
    tips: {
      title: "Questions worth bringing",
      items: ["How is my baby's feeding, weight and sleep progressing?", "Is there anything about my own recovery I should watch for?", "Which milestones should we expect to see next?", "When should we come back, and what should prompt an earlier call?"],
    },
    faqs: [
      ["How do the online consultations work?", "You book through us, and the consultation takes place by video call from home. We'll confirm timing on WhatsApp."],
      ["Can I add a consultation to a nanny package?", "Yes. Consultations are ₹1,999 each and can be added to any trial or package."],
      ["Is this for emergencies?", "No. For urgent medical concerns, please contact your doctor or emergency services."],
    ],
  },
  "family-moments": {
    factsTitle: "Why shared moments matter",
    facts: [
      f("Play together", "WHO's message for young children is to sit less and play more, with activity and play shared with family part of healthy growth.", "whoPlay"),
      f("Notice the milestones", "The CDC offers a free Milestone Tracker app and checklists that help parents notice, and celebrate, what their child can do at each age.", "cdc"),
    ],
    faqs: [
      ["Who are the outings and workshops for?", "Parents and children together. We'll share the age range for each event."],
      ["Can you help plan a milestone celebration?", "Yes. Tell us what you have in mind and we'll help make it simple and stress-free."],
    ],
  },
  "childrens-interests": {
    factsTitle: "Discover, don't decide too early",
    facts: [
      f("Try many, specialise later", "The American Academy of Pediatrics encourages children to sample multiple sports, and advises delaying single-sport specialisation until around age 15–16.", "hopkins"),
      f("Enjoyment and learning go together", "An OECD report found that children who said learning was their favourite part of early childhood education had significantly higher early learning scores, particularly in literacy and numeracy.", "oecd"),
      f("Let them choose", "Head Start notes that when children make choices during play, it leads to better focus and more learning.", "headStart"),
    ],
    faqs: [
      ["Will you push my child toward one activity?", "Never. We offer exposure and encouragement so children can discover their own interests, at their own pace."],
      ["Do you provide the classes yourselves?", "We connect your child with suitable classes, coaches, instructors and mentors, and help you choose the right fit."],
    ],
  },
  products: {
    factsTitle: "Choosing safely, whatever you buy",
    facts: [
      f("Sleep surfaces", "The AAP advises a firm, flat, non-inclined sleep surface that meets recognised safety standards, with no soft toys, pillows, blankets or bumper pads in the sleep space.", "aapSleep"),
      f("Not for routine sleep", "Car seats, strollers and swings aren't recommended for routine sleep, particularly for babies under 4 months.", "aapSleep"),
      f("Read the label on milks", "WHO notes sweetened milks aren't appropriate for babies and young children aged 6–23 months because of added sugar.", "whoComplementary"),
    ],
    faqs: [
      ["When does Mother & Baby Essentials launch?", "Soon. Message us and we'll let you know the moment it's ready."],
      ["What will it include?", "A carefully selected range of trusted products for mothers and babies. Curated, not cluttered."],
    ],
  },
  community: {
    factsTitle: "Why parent community helps",
    facts: [
      f("Peer support reduces isolation", "A Scottish Government evidence review found peer support can reduce social isolation and improve self-esteem and parenting confidence for new mothers, though results of formal programmes are mixed and most evidence is about mothers.", "scotPeer"),
      f("It's common to struggle", "WHO estimates about 13% of women who have just given birth experience a mental health condition. You are not alone, and reaching out early helps.", "whoMental"),
    ],
    faqs: [
      ["Who can join parent circles?", "New and experienced parents are welcome. We want mothers, fathers and caregivers to feel included."],
      ["Are talks and Q&As free?", "Details differ by event. We'll share them when we announce each one."],
    ],
  },
};

export const generalSteps = [
  ["Tell us what you need", "Pick a service and send your details on WhatsApp."],
  ["We match and confirm", "Our team confirms availability, timing and pricing with you."],
  ["Begin, with support", "Start when you're ready. We stay reachable throughout."],
];

export const DISCLAIMER = "General information from the linked public sources, not medical advice. Please speak to your doctor about your own situation.";
