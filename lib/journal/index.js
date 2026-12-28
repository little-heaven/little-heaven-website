// Journal batch: compact articles expanded to the full post shape. Publish dates run 5 per day from START,
// so a post goes live on its own date (blog.js hides future-dated posts until then).
import p1 from "./p1";
import p2 from "./p2";
import p3 from "./p3";
import p4 from "./p4";
import p5 from "./p5";
import p6 from "./p6";
import p7 from "./p7";

const START = "2026-12-29";
const PER_DAY = 5;
const IMG = {
  bc: "cat-baby-care", mw: "cat-mother-wellness", pl: "cat-play-and-learning", cc: "cat-consultations",
  fm: "cat-family-moments", pf: "pillar-family", pg: "pillar-growth", pc: "pillar-care", ab: "about", ch: "cat-childrens-interests",
};
const SRC = {
  aapSleep: ["AAP: A parent's guide to safe sleep", "https://www.healthychildren.org/English/ages-stages/baby/sleep/Pages/A-Parents-Guide-to-Safe-Sleep.aspx"],
  whoPost: ["WHO: Quality care in the first weeks after childbirth (2022)", "https://www.who.int/news/item/30-03-2022-who-urges-quality-care-for-women-and-newborns-in-critical-first-weeks-after-childbirth"],
  whoMental: ["WHO: Maternal mental health", "https://www.who.int/teams/mental-health-and-substance-use/promotion-prevention/maternal-mental-health"],
  whoFeed: ["WHO: Infant and young child feeding", "https://www.who.int/News-Room/Fact-Sheets/Detail/Infant-and-Young-Child-Feeding"],
  whoBf: ["WHO: Breastfeeding", "https://www.who.int/news-room/fact-sheets/detail/breastfeeding"],
  unicef: ["UNICEF: Early stimulation and learning", "https://www.unicef.org/zimbabwe/stories/development-young-child-stimulation-and-early-learning"],
  betterHealth: ["Better Health Channel: Postnatal exercise", "https://betterhealth.vic.gov.au/health/healthyliving/postnatal-exercise"],
  cdc: ["CDC: Developmental milestones", "https://www.cdc.gov/ncbddd/actearly/milestones/"],
  whoU5: ["WHO: Guidelines on physical activity, sedentary behaviour and sleep for children under 5", "https://www.who.int/publications/i/item/9789241550536"],
};

const day = (n) => {
  const d = new Date(START + "T00:00:00Z");
  d.setUTCDate(d.getUTCDate() + n);
  return d.toISOString().slice(0, 10);
};

const all = [p1, p2, p3, p4, p5, p6, p7].flat();

export const BATCH = all.map(([slug, title, description, topic, readMins, img, answer, sections, faqs, srcKeys, related], i) => ({
  slug, title, description, date: day(Math.floor(i / PER_DAY)), author: "Little Heaven Team", topic, readMins,
  image: IMG[img] || img, answer,
  body: sections.flatMap(([h, c]) => [{ h }, Array.isArray(c) ? { list: c } : { p: c }]),
  faqs, sources: srcKeys.map((k) => SRC[k]).filter(Boolean), related,
}));
