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
  "little-ones": { title: "Little Ones", blurb: "Sleep, play, milestones and growing up, month by month." },
};

export const POSTS = [
  {
    slug: "welcome-to-the-little-heaven-journal",
    title: "Welcome to the Little Heaven Journal",
    description: "Warm, practical reading for moms and dads in Bengaluru: baby care, recovery, sleep and growing up. Here is what we'll share and how we write it.",
    date: "2026-12-14",
    author: "Little Heaven Team",
    topic: "together",
    readMins: 2,
    image: "about",
    answer: "The Little Heaven Journal is a place for honest, gentle and practical reading for mothers and fathers, from the first days with a newborn to the toddler years.",
    body: [
      { p: "Becoming a parent changes everything, and nobody hands you a manual. So we are starting a journal: short, kind and useful reading for the two of you, written the way a trusted friend would explain it over a cup of chai." },
      { h: "What you'll find here" },
      { list: [
        "For Moms: recovery, feeding, rest and the feelings that rarely get talked about.",
        "For Dads: simple, hands-on ways to be involved from the very first day.",
        "For Both of You: sharing the load, sleepless nights and small wins.",
        "Little Ones: sleep, play and milestones, month by month.",
      ] },
      { h: "How we write" },
      { p: "No guilt, no scare headlines and no 'perfect parent' pressure. Where a topic touches health, we point to trusted sources such as the WHO, CDC and AAP, and we remind you that your own doctor knows your family best." },
      { quote: "As the baby grows, Little Heaven grows with the family." },
      { p: "A new post is on its way soon. Until then, if you'd like help with anything on your mind, message us on WhatsApp. We're happy to listen." },
    ],
    faqs: [
      ["Who writes the Little Heaven Journal?", "The Little Heaven team in Bengaluru, with health topics checked against trusted public sources such as the WHO, CDC and AAP."],
      ["Is the Journal medical advice?", "No. It is general information for parents. For anything about your health or your child's health, please speak to your doctor."],
    ],
    related: ["newborn-infant-care", "postnatal-massage"],
  },
];

// "Today" in India (IST), so a post dated tomorrow appears at midnight IST, not midnight UTC.
const today = () => new Date(Date.now() + 5.5 * 3600 * 1000).toISOString().slice(0, 10);
export const publishedPosts = () =>
  POSTS.filter((p) => p.date <= today()).sort((a, b) => (a.date < b.date ? 1 : -1));
export const getPost = (slug) => publishedPosts().find((p) => p.slug === slug);
export const fmtDate = (d) =>
  new Date(d + "T00:00:00").toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric" });
