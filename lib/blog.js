// THE JOURNAL (blog). To publish a post: add ONE object to the top of POSTS below. That's it.
// The list page, post page, share card, sitemap, llms.txt and JSON-LD all update automatically.
//
// Voice: warm and reassuring, like a trusted elder sibling or a family friend. Written for mothers AND
// fathers. Short sentences, no guilt, no scare words, no "perfect parent" language.
// Health content: cite a source (WHO, CDC, AAP, UNICEF, IAP) in `sources`, and keep the medical disclaimer.
//
// Post shape:
// {
//   slug: "kebab-case-url-words",          // use the words a parent would search
//   title: "…",                             // 45–60 chars, plain language, include the main keyword
//   description: "…",                       // 130–155 chars, answers the question in one line
//   date: "2026-12-16",                     // publish date (YYYY-MM-DD); future dates are hidden until that day
//   updated: "2026-12-20",                  // optional
//   author: "Little Heaven Team",
//   topic: "moms" | "dads" | "together" | "little-ones",
//   readMins: 4,
//   image: "hero",                          // a name from lib/photos.js (optional)
//   answer: "…",                            // 1–2 sentence direct answer shown first (great for AI answers)
//   body: [ { h: "Heading" }, { p: "Paragraph" }, { list: ["a","b"] }, { quote: "…" } ],
//   faqs: [ ["Question?", "Answer."] ],     // optional, becomes FAQ rich-result markup
//   sources: [ ["WHO: …", "https://…"] ],   // required for health claims
//   related: ["baby-care"],                 // optional service slugs to link at the end
// }

export const TOPICS = {
  moms: { title: "For Moms", blurb: "Recovery, feeding, rest and the feelings nobody warns you about." },
  dads: { title: "For Dads", blurb: "Practical, hands-on ways to be there, from day one." },
  together: { title: "For Both of You", blurb: "Sharing the load, the sleepless nights and the small wins." },
  "little-ones": { title: "For Baby", blurb: "Sleep, play, milestones and growing up, month by month." },
};

const S = {
  aapSleep: ["AAP: A parent's guide to safe sleep", "https://www.healthychildren.org/English/ages-stages/baby/sleep/Pages/A-Parents-Guide-to-Safe-Sleep.aspx"],
  whoPost: ["WHO: Quality care in the first weeks after childbirth (2022)", "https://www.who.int/news/item/30-03-2022-who-urges-quality-care-for-women-and-newborns-in-critical-first-weeks-after-childbirth"],
  whoMental: ["WHO: Maternal mental health", "https://www.who.int/teams/mental-health-and-substance-use/promotion-prevention/maternal-mental-health"],
  whoFeed: ["WHO: Infant and young child feeding", "https://www.who.int/News-Room/Fact-Sheets/Detail/Infant-and-Young-Child-Feeding"],
  whoU5: ["WHO: Guidelines on physical activity, sedentary behaviour and sleep for children under 5", "https://www.who.int/publications/i/item/guidelines-on-physical-activity-sedentary-behaviour-and-sleep-for-children-under-5-years-of-age"],
  unicef: ["UNICEF: Early stimulation and learning", "https://www.unicef.org/zimbabwe/stories/development-young-child-stimulation-and-early-learning-make-world-difference"],
  betterHealth: ["Better Health Channel: Postnatal exercise", "https://betterhealth.vic.gov.au/health/healthyliving/postnatal-exercise"],
  cdc: ["CDC: Developmental milestones", "https://www.cdc.gov/ncbddd/actearly/milestones/"],
};
const AUTH = "Little Heaven Team";

export const POSTS = [
  {
    slug: "what-does-a-newborn-care-nanny-do",
    title: "Newborn & Infant Care: What Does a Caregiver Actually Do?",
    description: "A plain guide to Newborn & Infant Care at home in Bengaluru: what a trained caregiver helps with, what they don't do, and how to choose 2, 4 or 8 hours.",
    date: "2026-12-20", author: AUTH, topic: "together", readMins: 4, image: "pillar-care",
    answer: "Newborn & Infant Care gives you a trained caregiver for the daily basics: feeding and burping, nappies, bathing, massage and settling. They do not give medical care. Many families start with a 2, 4 or 8 hour block.",
    body: [
      { p: "The first weeks with a baby are lovely and exhausting in equal measure. A trained caregiver for a few hours a day can mean a shower, a meal or a proper nap for you. Here is what to expect." },
      { h: "The everyday help" },
      { list: ["Feeding assistance and burping", "Nappy changes and hygiene care", "Baby bathing and skin care", "Baby massage", "Sleep routine support", "Gentle sensory play suited to a newborn"] },
      { h: "What a nanny does not do" },
      { p: "A caregiver is not a doctor. They do not diagnose, give medicines or replace your paediatrician. If something worries you, call your doctor. Housekeeping and cooking are also outside the role unless agreed in advance." },
      { h: "How many hours do you need?" },
      { list: ["2 hours: a bath, a massage and a settled baby while you rest.", "4 hours: a morning or afternoon of full support.", "8 hours: a working day covered, including feeds and naps."] },
      { h: "Questions to ask before you book" },
      { list: ["Is the caregiver ID and background verified?", "Are they trained in newborn care, hygiene and safety?", "What happens if the match is not right?", "Who can I call if I have a question during the day?"] },
      { p: "You are still the parent. A good caregiver follows your routine and your preferences, and shows you what works so you feel more confident, not less." },
    ],
    faqs: [["Can I book just a few hours?", "Yes. Newborn & Infant Care is available in 2, 4 or 8 hour blocks."], ["Is a nanny a substitute for a doctor?", "No. For any health concern, please speak to your paediatrician."]],
    sources: [S.whoPost, S.aapSleep], related: ["newborn-infant-care", "hourly-babysitting"],
  },
  {
    slug: "safe-sleep-for-newborns-and-night-help",
    title: "Safe Sleep for Newborns, and Getting Some Yourself",
    description: "The basics of safe infant sleep, plus how night nanny support can protect your rest during the early weeks. Calm, practical and guilt-free.",
    date: "2026-12-19", author: AUTH, topic: "little-ones", readMins: 4, image: "cat-baby-care",
    answer: "Put your baby to sleep on their back, on a firm, flat surface, with nothing soft or loose in the cot. A night nanny can handle feeds and settling so you can rest, as long as these same rules are followed.",
    body: [
      { p: "Nights with a newborn are long. The advice below is simple, but it matters. It comes from paediatric guidance, not from us." },
      { h: "The safe sleep basics" },
      { list: ["Back to sleep, for every sleep.", "A firm, flat sleep surface made for babies.", "No pillows, soft toys or loose blankets in the cot.", "Keep the baby's sleep space in your room, but not in your bed, for the early months.", "Keep the room comfortably cool, and do not overdress the baby."] },
      { h: "Why night help can matter" },
      { p: "Broken sleep wears everyone down. A trained night nanny looks after feeds, nappies and settling, and brings your baby to you when it is time to feed. You get a long stretch of rest, which helps your recovery and your mood." },
      { h: "What a night nanny follows" },
      { p: "Whoever cares for your baby at night should follow the same safe sleep rules you do. Share them at the start and ask for a short morning note on how the night went." },
      { quote: "Rest is not a luxury in the first weeks. It is part of recovery." },
    ],
    faqs: [["Can a night nanny breastfeed my baby?", "No. A nanny brings your baby to you for feeds and settles them afterwards."], ["Is it normal for a newborn to wake often?", "Yes. Newborns feed frequently, day and night. Speak to your paediatrician if you are worried."]],
    sources: [S.aapSleep, S.whoU5], related: ["night-nanny-support", "newborn-infant-care"],
  },
  {
    slug: "baby-massage-at-home",
    title: "Baby Massage at Home: A Gentle Starter Guide",
    description: "How to start baby massage at home, when to skip it, and what a trained practitioner can show you. Simple steps for calm, close time together.",
    date: "2026-12-18", author: AUTH, topic: "little-ones", readMins: 4, image: "pillar-growth",
    answer: "Baby massage is slow, gentle stroking with your baby calm and fed but not full. Skip it if your baby is unwell, and check with your paediatrician first if your baby was premature.",
    body: [
      { p: "Massage is one of the nicest ways to spend time with your baby. It needs no special equipment, only warm hands, a warm room and a calm moment." },
      { h: "Getting ready" },
      { list: ["Choose a quiet, warm room and a soft towel.", "Wait until your baby is alert and calm, not hungry and not just fed.", "Warm your hands and use a small amount of a plain oil your doctor is happy with.", "Talk or sing softly as you go."] },
      { h: "Simple strokes" },
      { list: ["Legs and feet: long, light strokes from thigh to ankle.", "Tummy: slow clockwise circles, gently.", "Arms and hands: soft strokes, opening the tiny fingers.", "Back: light strokes with the baby on their tummy, only while you watch closely."] },
      { h: "When to skip it" },
      { list: ["Your baby has a fever or seems unwell.", "There is a skin infection or rash.", "Soon after vaccinations or a procedure, unless your doctor agrees.", "Your baby is showing signs of distress. Stop, cuddle, and try another day."] },
      { h: "Learn it from a practitioner" },
      { p: "Many parents feel more confident after one guided session at home. A trained practitioner can show you the strokes that suit your baby's age, and leave you with notes to practise." },
    ],
    faqs: [["Does baby massage help sleep?", "It can make a bedtime routine feel calmer. It is not a treatment for sleep problems."], ["How often should I massage my baby?", "Many parents do it once a day. Follow your baby's cues."]],
    sources: [S.aapSleep, S.whoU5], related: ["baby-massage", "baby-massage-bathing-combo"],
  },
  {
    slug: "newborn-bath-time-tips",
    title: "Newborn Bath Time: Calm, Safe and Not Scary",
    description: "First-time parent tips for bathing a newborn: how often, what you need, how to look after the cord stump, and why a baby is never left alone in water.",
    date: "2026-12-17", author: AUTH, topic: "little-ones", readMins: 4, image: "cat-baby-care",
    answer: "Newborns don't need a daily bath. Two or three gentle baths a week is plenty. Keep everything within reach, keep the water warm, and never leave your baby alone in or near water.",
    body: [
      { p: "Bath time can feel nerve-racking at first. A small baby is slippery, and the cord stump looks delicate. With a little preparation it becomes one of the best parts of the day." },
      { h: "Before you start" },
      { list: ["Have towel, nappy, clean clothes and a mild baby wash ready.", "Warm the room.", "Check the water with your wrist or elbow. It should feel warm, not hot.", "Keep one hand on your baby at all times."] },
      { h: "The bath itself" },
      { list: ["Wash the face first with plain water, then the body, folds and nappy area last.", "Keep it short. A few minutes is enough.", "Wrap and dry well, especially in the skin folds."] },
      { h: "Caring for the cord stump" },
      { p: "Keep it clean and dry, and fold the nappy below it. Many doctors suggest sponge baths until it falls off. Ask your paediatrician what they recommend for your baby." },
      { h: "A baby is never left alone in water" },
      { p: "Not for a moment. If you need to answer the door, wrap your baby and take them with you." },
      { p: "If you would like someone to show you, a trained caregiver can do the bath with you and explain each step." },
    ],
    faqs: [["How often should I bathe a newborn?", "Two or three times a week is usually enough, with the face, neck and nappy area cleaned daily."]],
    sources: [S.whoPost], related: ["baby-bathing-hygiene", "baby-massage-bathing-combo"],
  },
  {
    slug: "postnatal-massage-when-to-start",
    title: "Postnatal Massage: When to Start and What to Expect",
    description: "A clear guide for new mothers on postnatal massage after vaginal birth or a caesarean: timing, what it helps with, safety and how to prepare.",
    date: "2026-12-16", author: AUTH, topic: "moms", readMins: 4, image: "cat-mother-wellness",
    answer: "Postnatal massage can ease aches and help you rest, but timing depends on how you delivered. Always get your doctor's clearance first, especially after a caesarean.",
    body: [
      { p: "Your body has done something huge. A good massage can feel like the kindest thing anyone does for you in those weeks." },
      { h: "What it can help with" },
      { list: ["Tight shoulders, neck and back from feeding and carrying", "A feeling of calm and rest", "Time just for you"] },
      { h: "When to start" },
      { p: "There is no single date. After an uncomplicated vaginal birth, many women are comfortable starting sooner. After a caesarean or any complication, wait until your doctor says it is safe. If you are unsure, ask at your check-up." },
      { h: "What to tell your therapist" },
      { list: ["How you delivered, and any stitches or complications", "Any pain, swelling or fever", "If you are breastfeeding", "Areas that feel sore or tender"] },
      { h: "Stop and call your doctor if" },
      { p: "You have heavy bleeding, fever, severe pain, a swollen painful calf, or anything that worries you." },
      { quote: "You do not have to earn rest. You are recovering." },
    ],
    faqs: [["Can I have a massage after a caesarean?", "Only once your doctor has cleared you, and the therapist should avoid the incision area."], ["Is it safe if I am breastfeeding?", "Generally yes. Tell your therapist so they can position you comfortably."]],
    sources: [S.whoPost, S.betterHealth], related: ["postnatal-massage", "postnatal-mother-care"],
  },
  {
    slug: "postnatal-yoga-and-physiotherapy",
    title: "Getting Strong Again: Postnatal Yoga and Physiotherapy",
    description: "When and how to ease back into movement after birth, what a physiotherapist checks, and why gentle pelvic floor and core work comes before hard workouts.",
    date: "2026-12-15", author: AUTH, topic: "moms", readMins: 4, image: "cat-mother-wellness",
    answer: "Gentle breathing and pelvic floor work can start early, as your doctor advises. Harder workouts wait for clearance. A physiotherapist can check your core and pelvic floor and give you a plan.",
    body: [
      { p: "Pregnancy and birth change your core, your posture and your pelvic floor. Rebuilding takes time, and it is not a race." },
      { h: "Start gently" },
      { list: ["Slow, deep breathing", "Pelvic floor activation, as your doctor advises", "Short walks", "Easy stretches for the neck, shoulders and back"] },
      { h: "What postnatal yoga adds" },
      { p: "A class designed for new mothers keeps the movements safe and the pace kind. It also gives you an hour that is about you." },
      { h: "When to see a physiotherapist" },
      { list: ["Leaking when you cough, laugh or exercise", "Pain in the back, hips or pelvis", "A visible gap or doming in the tummy", "Pain during intimacy", "You simply want a safe plan before returning to exercise"] },
      { h: "Wait for clearance before" },
      { p: "Running, heavy lifting and high-intensity training. Your doctor will usually review you at the check-up several weeks after birth." },
    ],
    faqs: [["Is it too late to start months after birth?", "No. Pelvic floor and core work help at any stage."]],
    sources: [S.betterHealth, S.whoPost], related: ["postnatal-yoga-fitness", "postpartum-physiotherapy"],
  },
  {
    slug: "breastfeeding-help-first-weeks",
    title: "Breastfeeding in the First Weeks: When to Ask for Help",
    description: "Common early breastfeeding worries, from latch to milk supply, and the signs that mean it is time to see a lactation consultant or your doctor.",
    date: "2026-12-14", author: AUTH, topic: "moms", readMins: 5, image: "pillar-care",
    answer: "Breastfeeding is natural but not always easy. Painful feeds, a poor latch or worry about supply are good reasons to ask a lactation consultant. Fever or a red, painful breast needs a doctor.",
    body: [
      { p: "WHO advises exclusive breastfeeding for about the first six months, with other foods added after that alongside continued breastfeeding. Reaching that point is easier with the right support early on." },
      { h: "Common early worries" },
      { list: ["The latch feels painful or shallow", "Cracked or sore nipples", "Worry about whether the baby is getting enough", "Engorgement or blocked ducts", "Choosing positions that feel comfortable"] },
      { h: "Signs things are going well" },
      { list: ["Your baby feeds often and swallows during feeds", "Plenty of wet and dirty nappies", "Your baby seems content after feeds"] },
      { h: "When to call a doctor" },
      { p: "Fever, a hot, red or hard painful area on the breast, or a baby who is not feeding well, very sleepy or losing weight." },
      { h: "How a lactation consultant helps" },
      { p: "They watch a feed, adjust the latch and positioning, and make a plan with you, including pumping and bottle tips if needed. One good session often changes how feeds feel." },
    ],
    faqs: [["Does breastfeeding hurt?", "Some tenderness early on is common, but ongoing pain is a sign to check the latch."]],
    sources: [S.whoFeed, S.whoPost], related: ["breastfeeding", "lactation-consultant"],
  },
  {
    slug: "feeling-low-after-birth",
    title: "Feeling Low After Birth? You Are Not Alone",
    description: "The difference between the baby blues and something longer, what support helps, and where to get help in India, including Tele-MANAS on 14416.",
    date: "2026-12-13", author: AUTH, topic: "moms", readMins: 4, image: "about",
    answer: "Mood swings in the first two weeks are very common. If sadness, anxiety or numbness lasts longer or makes daily life hard, speak to your doctor. Help works, and you do not have to wait.",
    body: [
      { p: "Nobody tells you that a new baby can bring tears as well as joy. Both can be true on the same day." },
      { h: "The baby blues" },
      { p: "Many mothers feel tearful, anxious or overwhelmed in the first days. This often settles within about two weeks." },
      { h: "When it may be more" },
      { list: ["Low mood or anxiety that lasts beyond two weeks", "Feeling numb, hopeless or unable to bond", "Not sleeping even when the baby sleeps", "Constant worry or racing thoughts", "Loss of interest in things you enjoy"] },
      { h: "What helps" },
      { list: ["Telling someone you trust, honestly", "Rest and regular meals", "Sharing the night shifts", "A confidential conversation with a counsellor", "Speaking to your doctor"] },
      { h: "If you need help now" },
      { p: "Tele-MANAS (14416) is a free helpline in India. If you have thoughts of harming yourself or your baby, call 112 or go to the nearest hospital straight away." },
      { p: "Fathers and partners can feel low too. Looking after each other counts." },
    ],
    faqs: [["Is feeling low after birth my fault?", "No. It is common, and it is treatable."]],
    sources: [S.whoMental, S.whoPost], related: ["postnatal-emotional", "postnatal-mother-care"],
  },
  {
    slug: "choosing-childcare-for-your-toddler",
    title: "Toddler & Childcare: What to Look For in Full-Day Care",
    description: "What to look for in Toddler & Childcare at home: routine, play, feeding, naps and the questions parents in Bengaluru should ask before they book.",
    date: "2026-12-12", author: AUTH, topic: "little-ones", readMins: 5, image: "cat-play-and-learning",
    answer: "Good Toddler & Childcare is a steady routine with a dedicated caregiver: meals, hygiene, naps, play and conversation. Ask about verification, training and what a normal day looks like.",
    body: [
      { p: "Between one and five years, children learn at an incredible pace. Whoever spends the day with them shapes much of it." },
      { h: "What a good day includes" },
      { list: ["Regular meals and snacks with feeding help", "Personal hygiene care", "Supervised play, indoors and out", "Sensory, creative and speech activities", "A calm nap routine"] },
      { h: "Why one dedicated caregiver matters" },
      { p: "Toddlers feel safest with a familiar face. A dedicated caregiver learns your child's cues, favourite songs and tricky moments." },
      { h: "Questions to ask" },
      { list: ["Are caregivers ID and background verified?", "What training have they had in hygiene and safety?", "What will a typical day look like for my child?", "How will you tell me about the day?", "What happens if my child and caregiver don't click?"] },
      { h: "Screens and play" },
      { p: "WHO guidance for under-fives encourages active play and limits sitting time and screens. Look for a routine that is mostly play, talk and movement." },
    ],
    faqs: [["Are 8, 10 and 24 hour options available?", "Yes. Toddler & Childcare is offered as 8, 10 or 24 hour care."]],
    sources: [S.whoU5, S.unicef], related: ["toddler-childcare", "sensory-development-activities"],
  },
  {
    slug: "first-30-days-baby-and-mom-care",
    title: "The First 30 Days: Caring for Baby and Mom Together",
    description: "A realistic guide to the first month at home, with tips for both parents, and how a 15 or 30 day Baby and Mom Care package can lighten the load.",
    date: "2026-12-11", author: AUTH, topic: "together", readMins: 5, image: "pillar-family",
    answer: "The first month is about three things: rest, feeding and recovery. Share the load, accept help, and consider Baby and Mom Care, which looks after the baby and the mother together.",
    body: [
      { p: "Everyone remembers the first month as a blur. A little planning makes it softer." },
      { h: "For mom" },
      { list: ["Rest whenever the baby sleeps", "Eat regularly and drink plenty of water", "Go to your check-ups", "Say yes to help"] },
      { h: "For dad or partner" },
      { list: ["Take a night shift for a bottle or a settle", "Handle nappies and burping", "Protect visiting hours", "Ask how she really is, and listen"] },
      { h: "What a care package covers" },
      { p: "Baby and Mom Care brings newborn care, baby massage and bathing, feeding and hygiene help, postpartum recovery support, postnatal massage and breastfeeding support. It runs for 15 or 30 days." },
      { h: "Or build your own" },
      { p: "If your needs are specific, Personalised Mother & Baby Care lets you choose caregiver hours, baby activities, wellness sessions and expert consultations, with one care coordinator." },
      { quote: "You were never meant to do the first month alone." },
    ],
    faqs: [["Can a package include a doctor?", "Expert consultations such as a paediatrician or gynaecologist can be added to Personalised Mother & Baby Care."]],
    sources: [S.whoPost, S.aapSleep], related: ["baby-and-mom-care", "personalised-mother-baby-care"],
  },
];

// "Today" in India (IST), so a post dated tomorrow appears at midnight IST, not midnight UTC.
const today = () => new Date(Date.now() + 5.5 * 3600 * 1000).toISOString().slice(0, 10);
export const publishedPosts = () =>
  POSTS.filter((p) => p.date <= today()).sort((a, b) => (a.date < b.date ? 1 : -1));
export const getPost = (slug) => publishedPosts().find((p) => p.slug === slug);
export const fmtDate = (d) =>
  new Date(d + "T00:00:00").toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric" });
