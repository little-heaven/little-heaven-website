// Age guides: /ages and /ages/<stage>. One page per stage of a child's first five years.
// Health facts come from WHO, CDC and AAP (see the sources). Keep every claim general and add "ages are a guide".
// To add a stage, add one object here. The page, sitemap entry, footer link and index card appear on their own.
const WHO_SLEEP = ["WHO: Guidelines on physical activity, sedentary behaviour and sleep for children under 5", "https://www.who.int/publications/i/item/guidelines-on-physical-activity-sedentary-behaviour-and-sleep-for-children-under-5-years-of-age"];
const WHO_FEED = ["WHO: Infant and young child feeding", "https://www.who.int/News-Room/Fact-Sheets/Detail/Infant-and-Young-Child-Feeding"];
const CDC = ["CDC: Developmental milestones", "https://www.cdc.gov/ncbddd/actearly/milestones/"];
const AAP_SLEEP = ["AAP: A parent's guide to safe sleep", "https://www.healthychildren.org/English/ages-stages/baby/sleep/Pages/A-Parents-Guide-to-Safe-Sleep.aspx"];
const UNICEF = ["UNICEF: Early stimulation and learning", "https://www.unicef.org/zimbabwe/stories/development-young-child-stimulation-and-early-learning-make-world-difference"];

import { AGE_MORE } from "@/lib/agesMore";
const BASE = [
  {
    slug: "newborn-0-3-months", label: "0 to 3 months", name: "Newborn", order: 1,
    metaTitle: "Newborn Care Guide: 0 to 3 Months",
    metaDescription: "What to expect from your newborn in the first 3 months: sleep, feeding, bathing and settling, plus home care in Bengaluru for you and your baby.",
    hero: "The first three months are about feeding, sleep and getting to know each other.",
    intro: "Everything is new in these weeks, for your baby and for you. Babies sleep a lot in short stretches, feed often and are learning your voice and face. Recovery matters just as much as baby care.",
    happening: ["Feeds often, day and night, in short stretches", "Starts to look at faces and settle to a familiar voice", "Sleeps in many short blocks, with no day and night pattern yet", "Needs support for the head and neck at all times", "Cries to tell you something: hunger, a nappy, tiredness or the need for a cuddle"],
    facts: [["Sleep", "About 14 to 17 hours a day in total, including naps (WHO)."], ["Feeding", "WHO recommends breast milk only for the first six months, where possible."], ["Safe sleep", "On the back, a firm flat surface, nothing soft in the cot."]],
    services: ["newborn-infant-care", "night-nanny-support", "baby-bathing-hygiene", "baby-massage", "breastfeeding", "postnatal-mother-care", "lactation-consultant", "paediatrician"],
    posts: ["what-does-a-newborn-care-nanny-do", "safe-sleep-for-newborns-and-night-help", "newborn-bath-time-tips", "first-30-days-baby-and-mom-care", "nanny-or-nurse-for-newborn"],
    faqs: [["How much should a newborn sleep?", "WHO guidance suggests about 14 to 17 hours a day, including naps, for babies from birth to 3 months. They sleep in short stretches, so this is normal."], ["How often should a newborn feed?", "Newborns feed often, commonly every two to three hours, day and night. Follow your baby's cues and your doctor's advice."], ["When should I call the doctor?", "Call your paediatrician if your baby has a fever, is hard to wake, is feeding poorly, has fewer wet nappies than usual, or you are worried. In an emergency, call 112."], ["When can I start baby massage?", "Many parents begin gentle massage once the cord stump has healed and their paediatrician agrees. Keep it short and stop if your baby is fussy."]],
    sources: [WHO_SLEEP, WHO_FEED, AAP_SLEEP],
  },
  {
    slug: "baby-3-6-months", label: "3 to 6 months", name: "Growing baby", order: 2,
    metaTitle: "Baby Care Guide: 3 to 6 Months",
    metaDescription: "What to expect from your baby at 3 to 6 months: sleep, tummy time, play and routines, with home care and massage in Bengaluru.",
    hero: "Your baby is more alert, more social and starting to find a rhythm.",
    intro: "Around this age many babies smile, laugh, reach for things and hold their heads steadier. Days start to feel a little more predictable, though sleep still changes week to week.",
    happening: ["Smiles, laughs and follows you with their eyes", "Holds the head up better, and may start to roll", "Reaches for and grabs toys, and brings them to the mouth", "Enjoys faces, songs and gentle play", "May start a more regular nap and bedtime pattern"],
    facts: [["Sleep", "About 12 to 16 hours a day for babies 4 to 11 months, including naps (WHO)."], ["Tummy time", "WHO suggests tummy time through the day for babies who are not yet moving around, building up to about 30 minutes in total."], ["Feeding", "Breast milk or formula only. Solid food is usually introduced from about six months."]],
    services: ["baby-massage", "baby-massage-bathing-combo", "sensory-development-activities", "baby-hydrotherapy", "hourly-babysitting", "newborn-infant-care", "night-nanny-support"],
    posts: ["when-can-you-start-baby-massage", "baby-massage-at-home", "sleep-routine-before-returning-to-work"],
    faqs: [["How much tummy time does my baby need?", "WHO suggests tummy time several times a day for babies who are not yet mobile, adding up to about 30 minutes. Start with a few minutes and watch your baby the whole time."], ["Is it normal for sleep to change at this age?", "Yes. Sleep patterns shift as babies grow. A steady bedtime routine helps, but expect some bumpy weeks."], ["What play is good at this age?", "Talking, singing, gentle massage, contrasting colours, rattles and floor time. Simple and short works best."], ["Can my baby try hydrotherapy now?", "Only with your paediatrician's go-ahead. Never leave a baby alone in or near water."]],
    sources: [WHO_SLEEP, CDC, AAP_SLEEP],
  },
  {
    slug: "baby-6-12-months", label: "6 to 12 months", name: "Active baby", order: 3,
    metaTitle: "Baby Care Guide: 6 to 12 Months",
    metaDescription: "What to expect at 6 to 12 months: first foods, sitting, crawling, sleep and play, with home care and expert help in Bengaluru.",
    hero: "Solids, crawling and new sounds: a busy, curious stage.",
    intro: "Most babies are on the move or nearly there. They babble, grab, sit up and want to explore everything. It is also usually the time when solid foods begin, alongside breast milk or formula.",
    happening: ["Sits, and often starts to crawl or pull up to stand", "Babbles and responds to their own name", "Picks things up and passes them hand to hand", "May feel shy with strangers or upset when you leave", "Begins to try solid foods"],
    facts: [["Sleep", "About 12 to 16 hours a day, including naps (WHO)."], ["First foods", "WHO recommends starting safe, nutritious solid foods from six months, while breastfeeding continues."], ["Screens", "WHO recommends no screen time for children under 1."]],
    services: ["sensory-development-activities", "hourly-babysitting", "newborn-infant-care", "nutritionist", "milestones", "baby-hydrotherapy", "baby-massage"],
    posts: ["when-can-you-start-baby-massage", "sleep-routine-before-returning-to-work", "why-join-a-mothers-group"],
    faqs: [["When should my baby start solids?", "WHO recommends starting from about six months, alongside continued breastfeeding. Ask your paediatrician about the right foods and how to begin."], ["Why is my baby upset when I leave?", "Separation worries are common at this age and usually pass. Short goodbyes and a familiar caregiver help."], ["How do I make my home safe for a crawler?", "Cover sockets, secure furniture and heavy items, keep small objects and cleaning products out of reach, and block stairs."], ["How much should my baby sleep?", "About 12 to 16 hours a day including naps, according to WHO. Every baby is different."]],
    sources: [WHO_SLEEP, WHO_FEED, CDC],
  },
  {
    slug: "toddler-1-2-years", label: "1 to 2 years", name: "First steps", order: 4,
    metaTitle: "Toddler Care Guide: 1 to 2 Years",
    metaDescription: "What to expect from a 1 to 2 year old: first steps, first words, sleep, play and routines, with toddler care at home in Bengaluru.",
    hero: "First steps, first words and a lot of energy.",
    intro: "Toddlers want to do everything themselves, and often at top speed. They are learning to walk, to talk and to say no. Routines, patience and safe places to explore help the most.",
    happening: ["Takes first steps and starts to walk with confidence", "Says first words and points to things they want", "Copies what you do", "Shows strong likes, dislikes and moods", "Tests limits, which is a normal part of growing up"],
    facts: [["Sleep", "About 11 to 14 hours a day, including naps (WHO)."], ["Active play", "WHO suggests at least 3 hours a day of physical activity of any intensity for ages 1 to 4."], ["Screens", "WHO recommends none at age 1, and no more than an hour a day at age 2, with less being better."]],
    services: ["toddler-childcare", "sensory-development-activities", "hourly-babysitting", "nutritionist", "milestones", "paediatrician"],
    posts: ["choosing-childcare-for-your-toddler", "childcare-both-parents-working-marathahalli", "toddler-routines-at-home-sarjapur-road"],
    faqs: [["When do toddlers start walking?", "Many walk between about 9 and 18 months. If you are worried, ask your paediatrician. Children develop at their own pace."], ["How many words should my toddler say?", "It varies a lot. Most are using some single words by about 18 months. If your child is not babbling or using words, mention it to your paediatrician."], ["How much sleep does a one-year-old need?", "About 11 to 14 hours a day, including naps, according to WHO."], ["How do I handle tantrums?", "Stay calm, keep your child safe, and wait for the storm to pass. A steady routine, enough sleep and simple choices can reduce them."]],
    sources: [WHO_SLEEP, CDC, UNICEF],
  },
  {
    slug: "toddler-2-3-years", label: "2 to 3 years", name: "Little talker", order: 5,
    metaTitle: "Toddler Guide: 2 to 3 Years Old",
    metaDescription: "What to expect from a 2 to 3 year old: talking, big feelings, toilet learning and play, with toddler care and activities at home in Bengaluru.",
    hero: "Sentences, big feelings and a growing sense of independence.",
    intro: "By now many children put two or three words together, ask questions and play make-believe. Feelings can be huge and short-lived. Routine, patience and play make the days smoother.",
    happening: ["Joins words into short sentences", "Plays pretend and enjoys simple games", "Runs, climbs and jumps with more skill", "Wants to dress, feed and do things alone", "Begins to show interest in using the toilet, in their own time"],
    facts: [["Sleep", "About 11 to 14 hours a day, including naps (WHO)."], ["Active play", "WHO suggests at least 3 hours a day of physical activity for ages 1 to 4."], ["Screens", "No more than an hour a day, with less being better (WHO)."]],
    services: ["toddler-childcare", "sensory-development-activities", "hourly-babysitting", "milestones", "nutritionist", "paediatrician"],
    posts: ["toddler-routines-at-home-sarjapur-road", "choosing-childcare-for-your-toddler", "is-my-child-ready-for-school"],
    faqs: [["When should I start toilet training?", "Wait for signs of readiness, such as staying dry for longer, interest in the toilet and telling you when they need to go. There is no deadline. Pressure usually makes it harder."], ["How do I help my child talk?", "Talk, read and sing together every day, name things as you go and give them time to answer. If you are worried about speech, ask your paediatrician."], ["Is it normal for my toddler to say no to everything?", "Yes. It is a normal sign of growing independence. Offer simple choices and stay calm."], ["What play suits this age?", "Pretend play, blocks, puzzles, painting, play dough, music and plenty of active outdoor time."]],
    sources: [WHO_SLEEP, CDC, UNICEF],
  },
  {
    slug: "preschool-3-5-years", label: "3 to 5 years", name: "Ready to explore", order: 6,
    metaTitle: "Preschooler Guide: 3 to 5 Years Old",
    metaDescription: "What to expect at 3 to 5 years: friendships, language, routines and school readiness, with childcare and activities at home in Bengaluru.",
    hero: "Friends, stories, questions and getting ready for school.",
    intro: "Preschoolers are curious, chatty and keen to play with other children. It is a good time to build routines, practise sharing and independence, and enjoy books together.",
    happening: ["Speaks in full sentences and asks endless questions", "Plays with other children and starts to take turns", "Draws, builds and enjoys stories", "Can dress, wash hands and use the toilet with little help", "Learns to name and manage feelings"],
    facts: [["Sleep", "About 10 to 13 hours a day for ages 3 to 4, including any naps (WHO)."], ["Active play", "At least 3 hours a day of physical activity, with about an hour at a brisk pace (WHO)."], ["Screens", "No more than an hour a day, with less being better (WHO)."]],
    services: ["toddler-childcare", "sensory-development-activities", "hourly-babysitting", "milestones", "paediatrician", "nutritionist"],
    posts: ["is-my-child-ready-for-school", "toddler-routines-at-home-sarjapur-road", "choosing-childcare-for-your-toddler"],
    faqs: [["Does my child need to read before school?", "No. Most schools do not expect it. Enjoying books, talking and playing with others matter more."], ["How can I help my child get ready for school?", "Keep a steady routine, read together, practise small jobs like dressing and washing hands, and visit the school or playground beforehand."], ["How much sleep does a preschooler need?", "About 10 to 13 hours a day for ages 3 to 4, according to WHO."], ["What if my child is shy?", "Many children are. Arrange short play dates, practise greetings together and let them warm up in their own time."]],
    sources: [WHO_SLEEP, CDC, UNICEF],
  },
];

export const AGE_STAGES = BASE.map((s) => ({ ...s, ...(AGE_MORE[s.slug] || {}) }));
export const getStage = (slug) => AGE_STAGES.find((s) => s.slug === slug);
