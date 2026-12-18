// Audience view of the service catalogue: three audience groups, and one research page per service.
// Every service lists who it is for (`audiences`), what is included, what is NOT included, how it works,
// how other providers in the market offer it (`providers`) and the sources behind the research.
// A service that serves more than one audience appears on each of those audience pages.
//
// Research notes: competitor details come from public listings and provider pages found in 2026 searches.
// Prices and inclusions change, so always re-check a listing before relying on it. Where no reference was
// found, `providers` is empty and the page simply doesn't show that block. Exclusions marked as policy are
// Little Heaven's proposed scope and must be confirmed by the team before launch.
import { SITE_URL, OPEN_CITY, trials, packages, inr } from "@/lib/data";

export const AUDIENCES = [
  {
    slug: "baby",
    title: "Baby Care",
    heading: "Baby Care",
    intro: "Everything for your child from birth to five years: nanny care, massage and sleep, play and learning, sports, arts and new skills.",
    rule: "From birth to about five years.",
    faqs: [
      ["What ages do the baby services cover?", "Baby services cover birth to about five years. Each service page shows the age range it suits, such as newborn care, toddler programmes and school readiness."],
      ["Are the nannies verified and trained?", "Yes. Every nanny is ID and background verified, and trained in newborn care, hygiene and safety before placement."],
      ["Which baby service should I start with?", "Many families start with a nanny trial or a baby sleep consultation, then add play and learning as the baby grows. We'll suggest what suits your baby."],
      ["Do you give medical advice for my baby?", "No. For health concerns, speak to your paediatrician. Our online paediatric consultation is for advice and follow-up."],
    ],
  },
  {
    slug: "mom",
    title: "Mom Care",
    heading: "Mom Care",
    intro: "Recovery and wellbeing after birth: postnatal massage, breastfeeding help, gentle movement, nutrition and emotional support.",
    rule: "For your recovery, feeding and wellbeing.",
    faqs: [
      ["When can I start postnatal massage?", "Get your doctor's clearance first, especially after a caesarean. Timing depends on how you delivered and how you are recovering."],
      ["Can I get breastfeeding help at home?", "Our lactation guidance covers latch, positioning, milk supply and painful feeding. Home visits and online sessions are available on enquiry."],
      ["Is it safe to exercise after birth?", "Gentle pelvic floor and breathing work can start early, as your doctor advises. Higher-intensity workouts wait for your doctor's clearance."],
      ["Where can I get support for low mood after birth?", "Our emotional wellbeing support is coming soon. If you feel very low or anxious, talk to your doctor. Tele-MANAS (14416) is free. If you have thoughts of harming yourself, call 112 now."],
    ],
  },
  {
    slug: "baby-and-mom",
    title: "Baby & Mom Care",
    heading: "Baby & Mom Care",
    intro: "Care that looks after you both: nanny care, doctor and nutrition consults, workshops, parent community and family days.",
    rule: "For both of you, and the whole family.",
    faqs: [
      ["Can I book nanny care and postnatal care together?", "Yes. Package 2 includes postnatal massage and recovery support alongside baby care."],
      ["Can I add a consultation to any service?", "Yes. Nutrition and online paediatric or gynaecologist consultations are ₹1,999 each, on top of any trial or package."],
      ["Are parent circles and workshops free?", "Some are free and some are paid, depending on the event. Each listing shows its fees and whether it is online or in person."],
      ["What is not included in family services?", "Entry tickets, food, travel and paid coaching or vendor fees are paid directly. Each service page lists what is not included."],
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
  hopkins: ["Johns Hopkins Medicine: Youth sport specialisation", "https://www.hopkinsmedicine.org/health/conditions-and-diseases/sports-injuries/youth-sport-specialization"],
  aapSports: ["AAP: Organised sports for children (2019)", "https://www.aap.org/en/news-room/news-releases/aap/2019/aap-encourages-organized-sports-for-the-fun-of-it/"],
  cdc: ["CDC: Developmental milestones", "https://www.cdc.gov/ncbddd/actearly/milestones/"],
  betterHealth: ["Better Health Channel: Postnatal exercise", "https://betterhealth.vic.gov.au/health/healthyliving/postnatal-exercise"],
};

// Service entry fields:
// slug, title, audiences[], status ("available" | "soon"), short, ages (optional), price (text),
// included[], excluded[], how[], care (optional safety note),
// providers[ [name, url|null, what they offer] ], sources[ [title, url] ], faqs[ [q, a] ]
export const SERVICES = [
  /* ---------------- Baby & Mom (shared) and Baby ---------------- */
  {
    slug: "nanny-care",
    title: "Nanny care (day & 24-hr)",
    audiences: ["baby", "baby-and-mom"],
    status: "available",
    short: "Trained, verified nannies for newborns and infants, by day or round the clock, with a 4-day trial before you choose a package.",
    price: `Trials: ${inr(trials[0].price)} (Day Nanny) or ${inr(trials[1].price)} (24-hr Nanny), valid for 4 days. Packages are quoted after the trial.`,
    included: [
      "Background- and ID-verified nanny, trained in newborn care, hygiene and safety",
      "Feeding support, burping, diapering, and baby laundry and sterilising",
      "Bathing, baby massage and a sleep routine",
      "Night feeds and settling (24-hr plan)",
      "Package 2 and 3 add postnatal massage and recovery support",
      "Quick replacement if the match isn't right",
    ],
    excluded: [
      "Nursing or medical procedures (such as wound dressing, injections or drips). Ask us for a nurse referral.",
      "Giving medicines unless written instructions from your doctor are shared and agreed first",
      "Household work beyond baby's needs, such as cooking for the family or deep cleaning",
      "Care for other children unless agreed in advance",
    ],
    how: [
      "Tell us your needs on a quick call or WhatsApp",
      "We match a verified nanny to your family",
      "Start a 4-day trial (Day or 24-hr)",
      "Choose a package and a schedule that suits you",
    ],
    care: "Nannies support everyday baby care. They are not medical staff. Share your baby's health needs and any doctor's instructions on day one.",
    providers: [
      ["Portea: nanny for baby care", "https://portea.com/new-born-baby-mother-care/nanny-for-baby-care", "Newborn nanny listed under postnatal services. Pricing is on quote and no packages are published."],
      ["Mother Touch Services", "https://www.mothertouchservices.com/blog/trusted-nanny-babysitter-services-in-india-mother-touch-services", "Nanny and babysitter service in Noida and Delhi NCR. Its 'Japa' postnatal care also covers mom's recovery."],
      ["YNB Healthcare", "https://www.deccanherald.com/connect/ynb-healthcare-pvt-ltd-bringing-comfort-care-and-compassion-to-every-indian-home-3792845", "Lists baby sitter, Japa maid, newborn and mother care, and nursing."],
      ["Apollo Homecare: mother and child care", "https://apollohomecare.com/long-term-care/mother-and-child-care/", "Home support across the parental, postnatal and infant stages."],
    ],
    sources: [SRC.aapSleep, SRC.whoU5],
    faqs: [
      ["Do nannies give medical care?", "No. Nannies help with everyday baby care. Medical procedures need a trained nurse or doctor, and we can point you to one."],
      ["What does the trial cost?", `Day Nanny is ${inr(trials[0].price)} and 24-hr Nanny is ${inr(trials[1].price)}. Both are valid for 4 days. Packages are quoted after the trial.`],
      ["Is a night nanny the same as a 24-hr nanny?", "Yes. The 24-hr plan covers night feeds and settling, and the day plan covers daytime care of up to 8 to 10 hours."],
    ],
  },
  {
    slug: "baby-massage",
    title: "Baby massage",
    audiences: ["baby"],
    status: "available",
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
    providers: [
      ["Askhd.in: baby massage programmes", "https://askhd.in/programs/", "Structured infant massage programmes listed online. Prices were not checked."],
      ["Tiny Touch: virtual massage class", "https://square.site/book/55BRD0YFS18DV/tinytouch-virtual", "Virtual class with a free 15-minute consultation first."],
      ["Cloudnine: baby massage guide", "https://www.cloudninecare.com/blog/magic-of-malish-the-science-behind-baby-massages", "Blog on baby massage. Its sleep and bonding benefits are mostly marketing claims, so treat them with care."],
    ],
    sources: [SRC.aapSleep, SRC.whoU5],
    faqs: [
      ["What age can my baby start massage?", "Most providers start from birth, but check with your paediatrician first, especially for a premature baby or after a procedure."],
      ["Does massage help my baby sleep?", "It can make a bedtime routine feel calmer. It is not a treatment for sleep problems. If sleep is a worry, see the Baby sleep consultation."],
    ],
  },
  {
    slug: "baby-hydrotherapy",
    title: "Baby hydrotherapy",
    audiences: ["baby"],
    status: "available",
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
      "Sessions for babies younger than 6 weeks (our proposed minimum, pending paediatric review; providers we found set between 2 days and 6 weeks)",
      "Unsupervised bathing in a pool or tub. A baby is never left alone in water.",
    ],
    how: [
      "Get your paediatrician's go-ahead",
      "Assessment with our practitioner",
      "Guided session, at home where equipment allows, or at a partner centre",
      "A short plan for the days after",
    ],
    care: "Water safety comes first. Never leave a baby alone in water, even for a moment.",
    providers: [
      ["The Fernandez Baby Spa, Hyderabad", "https://www.fernandezhospital.com/special-clinics/the-fernandez-baby-spa", "Hospital-based. Includes a paediatric check before the session, UV-sterilised and temperature-controlled water, and a 45-minute session of stimulation and massage."],
      ["Baby spas in Banjara Hills, Hyderabad", "https://lbb.in/hyderabad/baby-spa-banjara-hills", "Directory of baby spa providers in Banjara Hills."],
    ],
    sources: [SRC.whoU5, SRC.aapSleep],
    faqs: [
      ["Is baby hydrotherapy safe?", "Sessions are guided by trained practitioners and paced to your baby. Check with your paediatrician before booking, especially for a young or unwell baby."],
      ["Can I book it without a nanny package?", "Yes. It can be booked on its own, or as part of Package 3."],
    ],
  },
  {
    slug: "baby-sleep-consult",
    title: "Baby sleep consultation",
    audiences: ["baby"],
    status: "available",
    short: "One-to-one guidance on your baby's sleep, from newborn patterns to night wakings, with a written plan to follow.",
    price: "Pricing on enquiry",
    included: [
      "A video consultation to review sleep patterns and the daily routine",
      "An explanation of newborn sleep needs and cycles",
      "A written plan with practical steps",
      "Information to take away, and an optional follow-up",
    ],
    excluded: [
      "Cry-it-out or other sleep training methods. This is our policy and is not offered.",
      "Diagnosis of breathing problems during sleep or any medical condition. Please see your doctor.",
      "Overnight care. Book nanny care for that.",
    ],
    how: [
      "Share your baby's age, routine and concerns in a short form",
      "Video consultation (about one hour)",
      "Receive your written plan",
      "Optional follow-up",
    ],
    care: "Always place your baby on their back, on a firm, flat surface with no soft bedding, to sleep.",
    providers: [
      ["Gentle Baby Sleep India (Himani Dalmia)", null, "A 1-hour newborn sleep video session for babies up to about 4 months, a one-month programme with a written report, and a self-paced online course. Prices were not captured."],
    ],
    sources: [SRC.aapSleep],
    faqs: [
      ["Is a sleep consultation medical advice?", "No. It gives sleep guidance and routine help. For health concerns, see your doctor."],
      ["What age is it for?", "Newborns and infants. Ask us about the right plan for your baby's age."],
    ],
  },
  {
    slug: "cognitive-play",
    title: "Play & early learning",
    audiences: ["baby"],
    status: "available",
    short: "Sensory and cognitive play that builds curiosity, focus, problem-solving and the first steps in learning.",
    ages: "Birth to 2 years",
    price: "Pricing on enquiry",
    included: [
      "Age-appropriate sessions led by a trained facilitator",
      "Sensory play with touch, sound, sight and movement",
      "Songs, rhymes, stories and simple problem-solving games",
      "Parent and child play together, with ideas to take home",
      "A referral to a suitable learning programme when you want one",
    ],
    excluded: [
      "Developmental assessment or diagnosis. See the speech and paediatric services.",
      "Formal tuition or school curriculum teaching",
      "Full-day childcare or drop-off",
      "Screen-based activities. WHO advises no screen time for under-1s.",
    ],
    how: ["Choose a session or series for your child's age", "Attend with your child", "Take home simple ideas to keep play going"],
    providers: [
      ["Baby Sensory: Banashankari, Domlur and Whitefield", null, "Sensory classes for birth to 13 months, covering songs, balance, imagination and language."],
      ["Do Re Minis", "https://tribe.best/p/doreminisindia", "Baby sensory with live music and movement for 4 months to 2 years, plus performing arts classes."],
      ["Doeadear Early Years", "https://tribe.best/p/doeadear_earlyyears", "Weekend programme for 6 months to 5 years with messy play and sensory exploration."],
      ["The Little Gym, HSR Layout", "https://thelittlegym.in/hsr/", "Movement and gym programme for young children."],
    ],
    sources: [SRC.unicef, SRC.headStart, SRC.whoU5, SRC.oecd],
    faqs: [
      ["Do I need to attend with my child?", "Yes, for the younger age groups. Parents take part alongside the child."],
      ["Is this tuition?", "No. It is play-led learning. Tuition is a separate class that we can connect you with."],
      ["Will this test my child's development?", "No. It supports play. If you have a concern about development or learning, speak to your paediatrician first."],
    ],
  },
  {
    slug: "speech-communication",
    title: "Speech & communication activities",
    audiences: ["baby"],
    status: "available",
    short: "Fun, play-led activities that encourage first words, listening and confident communication.",
    price: "Pricing on enquiry",
    included: [
      "Songs, stories and conversation routines",
      "Simple home practice that parents can do during everyday moments",
      "Listening and turn-taking games",
      "Guidance on when to see a speech-language therapist",
    ],
    excluded: [
      "Speech therapy or clinical treatment for a speech or language disorder. A speech-language therapist provides that.",
      "Hearing tests. If you're worried about hearing, see an audiologist.",
    ],
    how: ["Tell us your child's stage and interests", "Join a session or a home activity plan", "Review progress together, and refer to therapy if needed"],
    care: "Where there is a real concern about speech or language delay, see a clinician early. Some therapists start from about 18 to 24 months when a delay shows.",
    providers: [
      ["Manipal Hospitals: speech therapy, Bengaluru", "https://www.manipalhospitals.com/bangalore/treatment/speech-therapy/", "Clinical speech therapy in a hospital setting."],
      ["AJ Speech Therapy, Basavanagudi", "https://sites.google.com/view/ajspeechtherapy", "Clinic with parent guidance, home training programmes and individual plans."],
      ["Pinnacle Blooms, Bengaluru", "https://pinnacleblooms.org/ask/where-can-i-find-speech-therapy-in-bengaluru", "Developmental check first, then therapy in its centres."],
      ["Superprof home speech sessions", "https://www.superprof.co.in/best-online-speech-and-language-therapy-expert-online-home-visit-assessment-and-therapy-enhance-communication-boost-confidence.html", "Marketplace listing for home sessions, around ₹1,200 for 45 to 60 minutes, with travel up to 30 km. Unverified."],
    ],
    sources: [SRC.unicef, SRC.cdc],
    faqs: [
      ["Is this the same as speech therapy?", "No. This is play-led support. Speech therapy is clinical, and we will refer you when it's needed."],
      ["When should I worry about speech?", "If your child isn't using words or shows little communication, speak to your paediatrician. Early help makes a difference."],
    ],
  },
  {
    slug: "toddler-programmes",
    title: "Toddler programmes",
    audiences: ["baby"],
    status: "available",
    ages: "2 to 3 years",
    short: "Small-group programmes where toddlers explore, make friends and build everyday routines.",
    price: "Pricing on enquiry",
    included: [
      "Small groups led by trained facilitators",
      "Circle time with songs, movement, stories and art",
      "Early social skills such as sharing, waiting and taking turns",
      "Parent participation for younger toddlers",
    ],
    excluded: [
      "Drop-off childcare or full-day creche",
      "Formal school lessons or academic tuition",
      "Pick-up and transport",
    ],
    how: ["Choose the programme for your toddler's age", "Try a session", "Join the group for the programme period"],
    providers: [
      ["Acemontessori toddler programme", "https://tribe.best/p/acemontessori/toddler-program", "Toddler programme listing. Location and schedule not checked."],
      ["Knowledge Origin toddler programme (6 months to 2 years)", "https://tribe.best/p/knowledgeorigin/toddler-program-6m-2y", "Toddler programme for 6 months to 2 years. Location and schedule not checked."],
      ["The Little Gym, HSR Layout", "https://thelittlegym.in/hsr/", "Group movement programme for young children."],
    ],
    sources: [SRC.headStart, SRC.whoU5],
    faqs: [
      ["Is this a childcare service?", "No. It is a short group programme with a facilitator. For childcare, see nanny care."],
      ["Do I need to stay?", "For the youngest toddlers, yes. Older toddlers may join with the facilitator's support."],
    ],
  },
  {
    slug: "school-readiness",
    title: "School-readiness experiences",
    audiences: ["baby"],
    status: "available",
    short: "Gentle preparation for school: routines, early literacy and numeracy through play, and social confidence.",
    ages: "3 to 5 years",
    price: "Pricing on enquiry",
    included: [
      "Early literacy and numeracy through play, such as letters, counting and patterns",
      "Routines: sitting, listening and following simple instructions",
      "Social and emotional readiness: sharing, and separating from a parent for short periods",
      "Take-home activities for parents",
    ],
    excluded: [
      "Formal tuition or exam preparation",
      "Admission tests or any guarantee of school admission",
      "School fees or school selection support",
    ],
    how: ["A short conversation with parents about readiness", "Play-based sessions over a set period", "A progress update and a practice plan for home"],
    providers: [
      ["Speel Bangalore: summer camps", "https://tribe.best/p/speel_bangalore", "Camps for 14 months to 5 years with circle time, arts, sensory play and storytelling."],
      ["Doeadear Early Years", "https://tribe.best/p/doeadear_earlyyears", "Early years programme for 6 months to 5 years, with creative projects."],
    ],
    sources: [SRC.oecd, SRC.headStart],
    faqs: [
      ["Does this prepare my child for a specific school?", "No. It builds general readiness. Each school has its own admission process."],
      ["What age should I start?", "Most families start in the year before school. Talk to us and we'll suggest what fits your child."],
    ],
  },
  {
    slug: "sports",
    title: "Sports & physical abilities",
    audiences: ["baby"],
    status: "available",
    short: "Movement, coordination, discipline and teamwork, starting with introductory sessions and the right coach.",
    ages: "Swimming from about age 4. Badminton and football from 5. Basketball from 6 (one provider's minimums)",
    price: "Pricing on enquiry. Academy fees are paid directly to the coach or academy.",
    included: [
      "Introductory trial sessions",
      "Matching to a sport and a coach suited to your child's age",
      "Basic movement, coordination and teamwork activities",
      "Advice on the right level, without early specialisation",
    ],
    excluded: [
      "Coaching or academy fees, which are paid directly to the coach or academy",
      "Competitive or elite training programmes",
      "Transport or venue costs",
    ],
    how: ["Tell us your child's interest and age", "Book an introductory session", "We connect you with a suitable coach"],
    providers: [
      ["Game Theory: kids' coaching and swimming", "https://www.gametheory.in/coaching/swimming/for-kids", "Free trial class for kids, temperature-controlled pools and small batches (one coach to six students for swimming). Prices vary by centre and package."],
      ["Fitmentkids", "https://m.indiamart.com/fitmentkids", "Kids' fitness, tennis, martial arts and other coaching in Bengaluru. Age groups not listed."],
      ["UrbanPro: swimming tutors", "https://www.urbanpro.com/bangalore/swimming-classes-for-kids", "Hundreds of tutors. Some offer free demo classes."],
    ],
    sources: [SRC.aapSports, SRC.hopkins],
    faqs: [
      ["Will my child have to commit?", "No. Try an introductory session first. Coaching fees are only paid to the coach or academy you choose."],
      ["Is this a competitive programme?", "No. It is an introduction to movement and teamwork. Any move to competitive training is a separate decision."],
    ],
  },
  {
    slug: "arts",
    title: "Arts & creativity",
    audiences: ["baby"],
    status: "available",
    short: "Drawing, painting, music, dance and crafts, so children can try creative paths before they choose one.",
    ages: "From about age 2, depending on the activity",
    price: "Pricing on enquiry. Instructor fees are paid directly.",
    included: [
      "Try-before-you-commit introductory sessions",
      "Connection to instructors in art, music, dance or craft",
      "Guidance on the right level and format for your child",
    ],
    excluded: [
      "Instruments, art supplies or equipment purchases",
      "Graded exams or competitions",
      "Instructor fees, which are paid directly",
    ],
    how: ["Share what your child enjoys creatively", "Book a trial session", "We connect you with a suitable instructor"],
    providers: [],
    sources: [SRC.unicef, SRC.headStart],
    faqs: [
      ["Do you run the classes yourselves?", "We connect you with instructors and mentors. The teaching is done by them."],
      ["Will my child be pushed into one art form?", "Never. We offer exposure, so your child can explore at their own pace."],
    ],
  },
  {
    slug: "skills",
    title: "Skills & hobby classes",
    audiences: ["baby"],
    status: "available",
    short: "Taster sessions in science, coding, music and speaking, then a match with the right class, coach or mentor.",
    ages: "From about age 3, depending on the activity",
    price: "Pricing on enquiry. Class and mentor fees are paid directly.",
    included: [
      "Hands-on taster sessions, such as simple experiments, coding games or public-speaking games",
      "Matching to a class, coach or mentor by interest and age",
      "Progress check-ins with parents",
      "No pressure to commit, and support to keep it fun and balanced",
    ],
    excluded: [
      "Teaching by Little Heaven. We connect you with providers who teach.",
      "Fees for classes, coaches or mentors, which are paid directly",
      "Professional certification or equipment purchases",
      "Choosing a child's path or specialisation for them",
    ],
    how: ["Pick the area your child is curious about", "Attend a taster session", "We suggest matched classes or mentors, and you decide whether to continue"],
    providers: [],
    sources: [SRC.hopkins, SRC.aapSports, SRC.unicef],
    faqs: [
      ["Do the tasters need any equipment?", "Basic materials are provided at the taster. Anything bigger is discussed first."],
      ["How do you choose a coach or class?", "We match by interest, age and location, and your child's comfort. The final choice is yours."],
      ["Will you push my child to specialise?", "Never. Early specialisation is not recommended, so we aim for exposure and enjoyment."],
    ],
  },

  /* ---------------- Mom ---------------- */
  {
    slug: "postnatal-massage",
    title: "Postnatal massage",
    audiences: ["mom"],
    status: "available",
    short: "Hands-on postnatal massage at home, to ease tension and support recovery after delivery.",
    price: "Pricing on enquiry",
    included: [
      "Postnatal massage by a trained therapist at home",
      "Gentle techniques paced to your recovery",
      "Advice on rest, posture and positioning",
      "Option to combine with nanny care (Package 2)",
    ],
    excluded: [
      "Medical treatment or wound care. Caesarean and perineal wounds need your doctor's check first.",
      "Massage without your doctor's clearance after complications such as high blood pressure, blood clots or infection",
      "Treatment of any medical condition. See your doctor.",
    ],
    how: ["Share your delivery type and your doctor's clearance", "Therapist assessment and consent", "A session at home, timed to your needs", "Follow-up if you need it"],
    care: "Get your doctor's clearance before massage, especially after a caesarean or if you have a medical condition.",
    providers: [
      ["Urban Company: spa at home, Bengaluru", "https://www.urbancompany.com/bangalore-spa-at-home", "Lists a Post natal category among spa-at-home services, with a minimum booking of ₹999 for general spa. Its pages say therapists are trained and female. Postnatal prices not confirmed."],
      ["Ayursh via Tribe: pre and postnatal care", "https://tribe.best/p/ayursh_ayurveda/pre-and-postnatal-care", "Therapeutic postnatal massage at home in Bengaluru, with mother and baby nutrition counselling. Prices not listed."],
      ["Portea: mother care", "https://portea.com/new-born-baby-mother-care/mother-care", "Postnatal care package for mothers. Pricing is on request."],
    ],
    sources: [SRC.whoPost],
    faqs: [
      ["When can I start postnatal massage?", "Ask your doctor first. Timing depends on how you delivered and how you're recovering."],
      ["Can I book it without a nanny?", "Yes. It can be booked alone, or with nanny care in Package 2."],
    ],
  },
  {
    slug: "breastfeeding",
    title: "Breastfeeding & lactation support",
    audiences: ["mom", "baby-and-mom"],
    status: "available",
    short: "One-to-one help with latch, positioning, milk supply and painful feeding, at home or online.",
    price: "Pricing on enquiry. Typical lactation consultations are reported at about ₹700 to ₹1,300 per session (MediBuddy).",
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
    providers: [
      ["Manipal Hospitals: lactation, Bengaluru", "https://www.manipalhospitals.com/bangalore/specialities/lactation/", "Hospital lactation service."],
      ["Lilavati Hospital: lactation", "https://www.lilavatihospital.com/lactation", "Consultant home visits after discharge for issues such as low supply and shallow latch."],
      ["Cloudnine: lactation and breastfeeding", "https://www.cloudninecare.com/doctor-consultation-online/lactation-breastfeeding-pune", "Online lactation consultations. Its home lactation booking is also listed."],
      ["Nari Care (Visakhapatnam)", "https://yourstory.com/herstory/2024/09/visakhapatnam-startup-nari-care-helping-women-in-their-breastfeeding-journey", "One-month plan with a consultation, a two-hour course and WhatsApp support. Plans are reported at ₹7,500 to ₹39,500."],
    ],
    sources: [SRC.whoFeed],
    faqs: [
      ["Do you give medical advice?", "Our support is practical feeding guidance. For infection, pain or medical concerns, see your doctor."],
      ["Do you help with pumping?", "Yes, with tips on pumping and bottle feeding, if that is part of your plan."],
    ],
  },
  {
    slug: "postnatal-movement",
    title: "Postnatal movement & pelvic floor",
    audiences: ["mom"],
    status: "available",
    short: "Light, safe movement and pelvic-floor work for your recovery, started only with your doctor's clearance.",
    price: "Pricing on enquiry",
    included: [
      "Pelvic floor and breathing exercises",
      "Core coordination and gentle strengthening",
      "Advice on tummy separation (diastasis recti) and posture",
      "A progression plan as your recovery moves on",
    ],
    excluded: [
      "High-intensity workouts before your doctor's clearance (often after the postnatal check)",
      "Treatment of pelvic floor disorders or pain. A women's health physiotherapist handles those.",
      "Weight-loss programmes",
    ],
    how: ["Share your delivery type and check-up notes", "An assessment of your recovery", "A session plan with a progression"],
    care: "Stop and talk to your doctor if you have pain, heavy bleeding, leaking or dizziness.",
    providers: [
      ["Aura: postnatal fitness, HRBR Layout", "https://tribe.best/p/aura.birthingpartner/postnatal-fitness-programs", "Core and pelvic-floor programmes that adapt to each mother's recovery and include emotional wellbeing."],
      ["Tribher Studio, Koramangala", "https://tribe.best/p/tribher.health/postnatal-recovery-program", "Core, pelvic floor and diastasis recti work, online and in studio, with nutrition guidance."],
      ["WomenFitness India", "https://www.womenfitness.org/?p=59785", "Postnatal fitness guidance for Indian mothers."],
      ["St George's NHS: postnatal exercise class (virtual model)", "https://www.stgeorges.nhs.uk/wp-content/uploads/2023/02/PHY_PNE.pdf", "A physiotherapy-led virtual class for mothers with pelvic floor or tummy separation issues, with a warm-up and a supervised return to exercise."],
    ],
    sources: [SRC.whoPost, SRC.betterHealth],
    faqs: [
      ["When can I start exercising?", "Start gentle pelvic-floor and breathing work early, as your doctor advises. Higher-intensity exercise waits for clearance."],
      ["Is this physiotherapy?", "No. If you have pain or a pelvic floor problem, see a women's health physiotherapist."],
    ],
  },
  {
    slug: "postnatal-emotional",
    title: "Postnatal emotional wellbeing support",
    audiences: ["mom", "baby-and-mom"],
    status: "soon",
    short: "Confidential check-ins and support for the emotional side of new parenthood. Being confirmed before launch.",
    price: "Coming soon. Pricing to be confirmed.",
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
    providers: [
      ["Bengaluru support groups for new mothers", "https://www.deccanherald.com/amp/story/india%2Fkarnataka%2Fbengaluru%2Fsupport-groups-connect-new-moms-with-experts-1133213.html", "A 2022 Deccan Herald report on Bengaluru groups helping mothers with postpartum depression. Check whether groups are still active."],
    ],
    sources: [SRC.whoMental],
    faqs: [
      ["Is this available now?", "Not yet. It's coming soon. Register your interest with us on WhatsApp."],
      ["Can it replace my doctor?", "No. It supports your wellbeing alongside your doctor's care."],
    ],
  },

  /* ---------------- Baby & Mom (shared) ---------------- */
  {
    slug: "nutrition",
    title: "Nutrition consultation",
    audiences: ["mom", "baby", "baby-and-mom"],
    status: "available",
    short: "Diet guidance for mom's recovery and breastfeeding, and for baby's feeding stage, in one consultation.",
    price: `${inr(1999)} per consultation, on top of any trial or package`,
    included: [
      "A one-to-one consultation with a nutrition expert, online or at home",
      "Diet for mom's recovery and breastfeeding",
      "Feeding-stage guidance for baby, including when to start solids (around 6 months, per WHO)",
      "Written meal ideas",
    ],
    excluded: [
      "Prescribed medicines or supplements. See your doctor.",
      "Treatment of diabetes or other medical conditions. Diet guidance works alongside your doctor's plan.",
      "Ongoing meal delivery or cooking",
    ],
    how: ["Book and pay the consultation", "Share your feeding stage, diet and health history", "Receive a written plan with a follow-up"],
    providers: [
      ["Portea: postnatal care", "https://portea.com/new-born-baby-mother-care/postnatal-care", "Includes diet and exercise care for the mother within a postnatal package. Pricing on request."],
    ],
    sources: [SRC.whoComp, SRC.whoFeed],
    faqs: [
      ["Is this a dietitian?", "The consultation gives nutrition guidance. For medical diet needs, your doctor or a registered dietitian should lead."],
      ["When should I start solids for baby?", "WHO advises exclusive breastfeeding for about six months, then complementary foods alongside breastfeeding. Ask us for a plan that suits your baby."],
    ],
  },
  {
    slug: "online-consult",
    title: "Online paediatric & gynaecologist consultations",
    audiences: ["baby", "mom", "baby-and-mom"],
    status: "available",
    short: "Video consultations with a paediatrician for your baby, or a gynaecologist for you, from home.",
    price: `${inr(1999)} per consultation, on top of any trial or package`,
    included: [
      "A video consultation with a paediatrician (for baby) or a gynaecologist (for mom)",
      "Advice on common concerns",
      "Prescriptions where the doctor judges it appropriate",
      "Follow-up advice within the consultation",
    ],
    excluded: [
      "Emergencies. Call 112 or go to the nearest emergency room.",
      "Physical examinations, procedures, tests or scans",
      "Second opinions on hospital treatment",
    ],
    how: ["Choose a paediatrician or gynaecologist", "Book and pay", "Join the video consultation, then receive notes"],
    care: "For a baby who is breathing with difficulty, unresponsive, blue or very unwell, call 112 now.",
    providers: [
      ["Cloudnine: online doctor consultations", "https://www.cloudninecare.com/doctor-consultation-online/lactation-breastfeeding-pune", "Online consultations with specialists, including lactation and nursing."],
      ["MediBuddy: doctor consultations", "https://www.medibuddy.in/doctor-consultations/delhi/lactation-consultant", "Online and clinic consultations. Fees vary by specialist."],
    ],
    sources: [SRC.aapSleep, SRC.whoPost],
    faqs: [
      ["Can a video call replace a hospital visit?", "Not for an emergency or a physical examination. It is good for advice and follow-up."],
      ["Is one consultation enough?", "It depends on the concern. The doctor will tell you if you need another visit."],
    ],
  },
  {
    slug: "parent-baby-workshops",
    title: "Parent & baby workshops",
    audiences: ["baby-and-mom"],
    status: "available",
    short: "Hands-on sessions led by experts on the questions parents ask most: newborn care, first aid, feeding and play.",
    price: "Pricing on enquiry per workshop",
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
    providers: [
      ["Cloudnine: newborn care, first three months (online)", "https://web.cloudninecare.com/online-classes/newborn-care-the-first-3-months", "Online class for new parents. Check the current schedule."],
      ["Cloudnine: baby and child first aid (6 months to 3 years)", "https://web.cloudninecare.com/online-classes/baby-and-child-first-aid-6-months-till-2-3-years-old", "First-aid webinar for parents, including choking prevention."],
      ["Aura Birthing Partner: workshops", "https://tribe.best/p/aura.birthingpartner", "Practical newborn care, handling and breastfeeding workshops. Location and dates not confirmed."],
    ],
    sources: [SRC.cdc, SRC.whoPost],
    faqs: [
      ["Do I need experience?", "No. The workshops are for first-time and experienced parents alike."],
      ["Does this replace a first aid course?", "It is an introduction. A certified first aid course is a fuller training."],
    ],
  },
  {
    slug: "parent-circles",
    title: "Parent circles & meetups",
    audiences: ["mom", "baby-and-mom"],
    status: "available",
    short: "Regular gatherings where parents share, learn and make friends, for new and experienced parents alike.",
    price: "Free or low-cost, depending on the meetup",
    included: [
      "Regular in-person or online meetups for parents",
      "Peer support and sharing of experiences",
      "A relaxed, welcoming space for new and experienced parents",
    ],
    excluded: [
      "Counselling or therapy (see emotional wellbeing support)",
      "Babysitting during meetups",
      "Medical advice from other parents",
    ],
    how: ["Pick a circle or meetup", "Join in person or online", "Get updates on upcoming meetups"],
    providers: [
      ["Bengaluru Pregnant, Breastfeeding & New Moms Meetup", "https://www.meetup.com/bengaluru-pregnant-breastfeeding-moms-meetup-group/events/310375917", "Online and in-person meetups for mothers. Check the current events."],
      ["Aura: community support programmes", "https://tribe.best/p/aura.birthingpartner/community-support-programs", "Breakfast meetups and group discussions for expectant and new mothers."],
      ["Bangalore Mothers' Community", "https://safehugs.in/blogs/kids-and-parents/women-communities-in-bengaluru", "Large online community with meetups in areas such as Indiranagar and HSR Layout."],
      ["Breastfeeding Support for Indian Mothers (BSIM)", "https://bsim.org.in", "Pan-India breastfeeding support group with a Bengaluru presence."],
    ],
    sources: [SRC.whoMental],
    faqs: [
      ["Do I have to speak in every meetup?", "No. You can just listen."],
      ["Are these meetups free?", "Many are. Check each circle for its current fees."],
    ],
  },
  {
    slug: "expert-talks",
    title: "Expert talks & Q&As",
    audiences: ["baby", "mom", "baby-and-mom"],
    status: "available",
    short: "Sessions with doctors, specialists and educators on the questions parents ask most.",
    price: "Free or low-cost, per talk",
    included: [
      "Live talks by doctors, specialists and educators",
      "Open Q&A on common parenting questions",
      "General information for all families",
    ],
    excluded: [
      "Individual medical advice. Book a consultation for that.",
      "Diagnosis of your child in an open session",
      "Sponsored product promotion",
    ],
    how: ["See the upcoming talks", "Register your place", "Join live and ask your questions"],
    providers: [
      ["Cloudnine: online classes for parents", "https://web.cloudninecare.com/online-classes/busting-myths-newborn-care", "Free-to-join webinars for new parents, such as myth-busting on newborn care. Check current dates."],
    ],
    sources: [SRC.whoU5],
    faqs: [
      ["Can I ask a personal question?", "Yes, in the Q&A. For a detailed personal concern, book a consultation."],
      ["Will talks be recorded?", "Where possible we'll share a recording. Please check each talk."],
    ],
  },
  {
    slug: "family-support",
    title: "Family assistance",
    audiences: ["baby-and-mom"],
    status: "available",
    short: "A friendly team to help with questions, referrals and day-to-day family needs.",
    price: "Free to ask. Services you book are priced separately.",
    included: [
      "Help with questions about our services",
      "Referrals to trusted providers",
      "Support over WhatsApp",
    ],
    excluded: [
      "Emergency response. Call 112 in an emergency.",
      "Paying bills or running errands",
      "Legal or financial advice",
    ],
    how: ["Message us on WhatsApp", "Tell us what you need", "We reply or refer you to the right provider"],
    providers: [
      ["Portea: family counselling in postnatal care", "https://portea.com/new-born-baby-mother-care/postnatal-care", "Postnatal packages include counselling for family members. Pricing on request."],
    ],
    sources: [SRC.whoPost],
    faqs: [
      ["Is this free?", "Asking us a question is free. Services you choose are priced separately."],
      ["How quickly will you reply?", "Our team replies on WhatsApp during working hours."],
    ],
  },
  {
    slug: "family-days",
    title: "Family outings & activities",
    audiences: ["baby-and-mom"],
    status: "available",
    short: "Curated outings and activities the whole family can enjoy together, hosted by our team.",
    price: "Pricing per outing. Entry, food and travel are paid separately.",
    included: [
      "Curated outings for parents and children",
      "Hosting by our team",
      "Age-appropriate, stroller-friendly venues where possible",
    ],
    excluded: [
      "Entry tickets, food and travel, which families pay directly",
      "Supervised childcare during an outing",
      "Outings in unsafe or unsuitable weather",
    ],
    how: ["Pick an outing", "Book your place", "Meet the host and enjoy the day together"],
    providers: [],
    sources: [SRC.whoU5],
    faqs: [
      ["Can grandparents come?", "Yes, most outings welcome the whole family. Check the outing details."],
      ["What should we bring?", "Water, snacks, a change of clothes and anything your baby needs. Details are shared when you book."],
    ],
  },
  {
    slug: "milestones",
    title: "Milestone celebrations",
    audiences: ["baby", "baby-and-mom"],
    status: "available",
    short: "Help planning and hosting the little milestones that matter, simply and without stress.",
    price: "Pricing on enquiry, based on the plan",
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
    providers: [],
    sources: [SRC.cdc],
    faqs: [
      ["Can you plan a party at home?", "Yes. Home celebrations are simple to arrange and we can help."],
      ["Who pays for vendors?", "You pay them directly. We help you choose and coordinate."],
    ],
  },

  /* ---------------- Products (soon, shared) ---------------- */
  {
    slug: "essentials",
    title: "Mom & Baby Essentials",
    audiences: ["baby", "mom", "baby-and-mom"],
    status: "soon",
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
    providers: [],
    sources: [SRC.aapSleep],
    faqs: [
      ["When will it launch?", "It's coming soon. Message us and we'll let you know as soon as it's ready."],
      ["Will every product be medically checked?", "We aim to select products carefully. Always check the label and speak to your doctor about your baby's needs."],
    ],
  },
];

// Short labels for the sub-navigation buttons.
export const NAV_LABEL = { baby: "Baby Care", mom: "Mom Care", "baby-and-mom": "Baby & Mom Care" };

// Each service has its own photo (public/images/services/<slug>.jpg, credits in public/images/CREDITS.md).
const ALT = {
  "nanny-care": "A caregiver gently tending a newborn in a cot",
  "baby-massage": "Hands gently massaging a baby's hand",
  "baby-hydrotherapy": "A happy baby sitting in a white bathtub",
  "baby-sleep-consult": "A sleeping baby in a white cot",
  "cognitive-play": "A baby exploring a colourful shape-sorter toy",
  "speech-communication": "A mother reading a book with her toddler",
  "toddler-programmes": "Toddlers playing together in a bright playroom",
  "school-readiness": "A little girl pointing at a number and alphabet poster",
  sports: "Young children playing football",
  arts: "Girls painting together at an art table",
  skills: "Children doing a science experiment with a microscope",
  "postnatal-massage": "A woman resting under a towel at a calm spa",
  breastfeeding: "A mother breastfeeding her baby outdoors",
  "postnatal-movement": "A mother stretching at home with her daughter",
  "postnatal-emotional": "A mother and child by a window in soft light",
  nutrition: "A fresh bowl of fruit and vegetables",
  "online-consult": "A doctor on a video consultation at a laptop",
  "parent-baby-workshops": "A father playing with his baby on the floor",
  "parent-circles": "Parents holding their smiling baby",
  "expert-talks": "A speaker with a microphone presenting to a room",
  "family-support": "A grandmother embracing a young mother at home",
  "family-days": "A family enjoying a picnic in the park",
  milestones: "A baby with a first birthday cake",
  essentials: "Natural baby care products in a woven basket",
};
export const servicePhoto = (slug) => (ALT[slug] ? { src: `/images/services/${slug}.jpg`, alt: ALT[slug] } : null);

// "Starts from" prices shown in each service hero. PROPOSED values benchmarked to the market research in
// docs/PRICING_RESEARCH.md (only the nanny trial and the ₹1,999 consultations were set by the business).
// Confirm every figure with the team before launch. `text` is used where there is no price to show.
const PRICE_FROM = {
  "nanny-care": { amount: 3499, unit: "for a 4-day Day Nanny trial" },
  "baby-massage": { amount: 999, unit: "per home session" },
  "baby-hydrotherapy": { amount: 1999, unit: "per session" },
  "baby-sleep-consult": { amount: 2499, unit: "per consultation" },
  "cognitive-play": { amount: 799, unit: "per session" },
  "speech-communication": { amount: 999, unit: "per session" },
  "toddler-programmes": { amount: 3500, unit: "per month" },
  "school-readiness": { amount: 3999, unit: "per month" },
  sports: { amount: 2000, unit: "per month, after a free trial" },
  arts: { amount: 2800, unit: "per month" },
  skills: { amount: 900, unit: "per workshop" },
  "postnatal-massage": { amount: 1999, unit: "per 60-minute session" },
  breastfeeding: { amount: 999, unit: "per session" },
  "postnatal-movement": { amount: 799, unit: "per session" },
  "postnatal-emotional": { text: "Pricing announced at launch" },
  nutrition: { amount: 1999, unit: "per consultation" },
  "online-consult": { amount: 1999, unit: "per consultation" },
  "parent-baby-workshops": { amount: 999, unit: "per workshop" },
  "parent-circles": { text: "Free to join" },
  "expert-talks": { text: "Free to attend" },
  "family-support": { text: "Free to ask" },
  "family-days": { amount: 499, unit: "per family, tickets extra" },
  milestones: { amount: 2999, unit: "for planning and coordination" },
  essentials: { text: "Pricing announced at launch" },
};
export const priceFrom = (slug) => {
  const p = PRICE_FROM[slug];
  if (!p) return null;
  return p.text ? { text: p.text } : { value: inr(p.amount), unit: p.unit };
};

export const getService = (slug) => SERVICES.find((s) => s.slug === slug);
export const getAudience = (slug) => AUDIENCES.find((a) => a.slug === slug);
export const servicesFor = (audience) => SERVICES.filter((s) => s.audiences.includes(audience));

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
//   "book"    fixed price, ready to book (nanny trial, priced consultations)
//   "enquire" needs a quick conversation first
//   "notify"  coming soon
const BOOKABLE = new Set(["nanny-care", "nutrition", "online-consult"]);
export const actionOf = (s) => (s.status === "soon" ? "notify" : BOOKABLE.has(s.slug) ? "book" : "enquire");
export const ACTION_LABEL = { book: "BOOK NOW", enquire: "ENQUIRE NOW", notify: "NOTIFY ME" };
// The plan string a button sends to the booking form (nanny care starts with the Day Nanny trial).
export const planOf = (s) => (s.slug === "nanny-care" ? trials[0].plan : s.title);

// Booking-form options: care group -> services. Each service keeps one name everywhere.
export const enquiryOptions = AUDIENCES.map((a) => ({
  slug: a.slug,
  title: a.title,
  items: servicesFor(a.slug).flatMap((s) => {
    if (s.slug === "nanny-care") {
      return [
        ...trials.map((t) => ({ label: `${s.title}: 4-day trial, ${t.name} (${inr(t.price)})`, value: t.plan, action: "book" })),
        ...packages.map((pk) => ({ label: `${s.title}: Package ${pk.n}, ${pk.title}`, value: pk.plan, action: "enquire" })),
      ];
    }
    const pf = priceFrom(s.slug);
    if (s.status === "soon") return [{ label: `${s.title} (notify me when it launches)`, value: s.title, action: "enquire" }];
    const priced = actionOf(s) === "book" && pf?.value;
    return [{ label: priced ? `${s.title} (${pf.value})` : s.title, value: s.title, action: actionOf(s) === "book" ? "book" : "enquire" }];
  }),
}));
