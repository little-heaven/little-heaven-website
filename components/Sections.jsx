import PriceTag from "./PriceTag";
import Link from "next/link";
import Image from "next/image";
import Icon from "./Icon";
import Logo from "./Logo";
import Photo, { hasPhoto } from "./Photo";
import { photoAlt } from "@/lib/photos";
import { PlanButton } from "./BookForm";
import Breadcrumbs from "./Breadcrumbs";
import { AUDIENCES, NAV_LABEL, SERVICES, KIND_LABEL, servicesFor, getService } from "@/lib/audience";
import ServiceArt from "./ServiceArt";
import Carousel from "./Carousel";
import { AREA_PAGES } from "@/lib/areas";
import { AGE_STAGES } from "@/lib/ages";
import CareExplorer from "./CareExplorer";
import CarePanel from "./CarePanel";
import {
  BRAND, feel, faqs,
  wa, CONTACT, COMPANY, AREAS, OPEN_CITY, CITY_LINE,
} from "@/lib/data";
import { HOW_STEPS, HOW_PROMISES, HOW_CHOOSE } from "@/lib/content";
import { publishedPosts, TOPICS, fmtDate } from "@/lib/blog";

export function Head({ eyebrow, title, text }) {
  return (
    <header className="head">
      {eyebrow && <p className="kicker">{eyebrow}</p>}
      <h2>{title}</h2>
      {text && <p className="sub">{text}</p>}
    </header>
  );
}

// `crumbs` is the trail below Home, e.g. [["About", "/about"]]. It renders the visible breadcrumb and its JSON-LD.
export function PageHero({ title, em, text, eyebrow, image, art, crumbs, price }) {
  const photo = image && hasPhoto(image);
  const split = photo || art;
  return (
    <section className="page-hero">
      <div className={"container" + (split ? " ph-grid" : "")}>
        <div>
          {crumbs && <Breadcrumbs items={crumbs} />}
          {eyebrow && <p className="kicker">{eyebrow}</p>}
          <h1>{title} {em}</h1>
          {text && <p className="lead">{text}</p>}
          {price && (
            <p className="hero-price">
              {price.text ? <b>{price.text}</b> : <><span>Starts from</span><b>{price.value}</b><small>{price.unit}</small></>}
            </p>
          )}
        </div>
        {art && <div className="ph-photo ph-art">{art}</div>}
        {photo && <div className="ph-photo"><Photo name={image} alt={photoAlt(image)} ratio="4 / 3" priority sizes="(min-width:768px) 40vw, 100vw" /></div>}
      </div>
    </section>
  );
}

/* ---------------- Home ---------------- */

// Home hero: short, with the three care groups visible at first glance (info row + labelled photo tiles).
const HERO_GROUPS = {
  baby: "Birth to 5 years",
  mom: "Recovery & wellbeing",
  "baby-and-mom": "Doctors, nutrition & community",
};
const HERO_TILES = [
  { slug: "baby-and-mom", src: "/images/hero.jpg", alt: "A smiling mother holding her newborn baby at home", cls: "t1" },
  { slug: "baby", src: "/images/services/cognitive-play.jpg", alt: "A baby exploring a colourful toy", cls: "t2" },
  { slug: "mom", src: "/images/services/postnatal-massage.jpg", alt: "A woman resting at a calm spa", cls: "t3" },
];

export function Hero() {
  const [lead, ...rest] = BRAND.tagline.split(". ");
  return (
    <section className="hv" id="top">
      <div className="container hv-grid">
        <div>
          <p className="hv-badge">The parenthood company · {OPEN_CITY}</p>
          <h1><span>{lead}.</span> {rest.join(". ")}</h1>
          <p className="hv-sub">Care for your baby, care for you, and care for both of you. At home in Bengaluru.</p>
          <ul className="hv-care">
            {AUDIENCES.map((a) => (
              <li key={a.slug}>
                <Link href={`/for/${a.slug}`}>
                  <b>{a.title}</b>
                  <span>{HERO_GROUPS[a.slug]}</span>
                  <small>{servicesFor(a.slug).length} services</small>
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div className="hv-collage">
          {HERO_TILES.map((t) => (
            <Link key={t.slug} href={`/for/${t.slug}`} className={`hv-tile ${t.cls}`}>
              <Image src={t.src} alt={t.alt} fill priority={t.cls === "t1"} sizes="(min-width:900px) 24vw, 46vw" style={{ objectFit: "cover" }} />
              <span className="hv-label">{AUDIENCES.find((a) => a.slug === t.slug).title}</span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

// Home: pick Baby, Mom or Both with tabs. Only that group shows: its packages (photo, length, key inclusions),
// then a carousel of extras that are not already inside a package.
const TAB_SUB = { baby: "For your baby, birth to 5 years", mom: "For you, recovery and wellbeing", "baby-and-mom": "For both of you, together" };

export function FamilyDoors() {
  const tabs = AUDIENCES.map((a) => ({ slug: a.slug, title: a.title, sub: TAB_SUB[a.slug] }));
  return (
    <section className="section tint" id="for-families">
      <div className="container">
        <Head eyebrow="Our care" title="Who is the care for?" />
        <CareExplorer tabs={tabs}>
          {AUDIENCES.map((a) => {
            const all = servicesFor(a.slug);
            const pk = all.filter((s) => s.kind === "package");
            const covered = new Set(pk.flatMap((p) => p.coversAddons || []));
            const extras = all.filter((s) => (s.kind === "service" || s.kind === "expert") && !covered.has(s.slug));
            return <CarePanel key={a.slug} audience={a} packages={pk} addons={extras} />;
          })}
        </CareExplorer>
      </div>
    </section>
  );
}

// Side-scrolling row of photo cards for add-ons and consultations.
export function AddonScroller({ items }) {
  return (
    <Carousel label="Add-ons">
      {items.map((s) => (
        <li key={s.slug}>
          <Link href={`/guide/${s.slug}`} className="addon-card">
            <ServiceArt slug={s.slug} size="card" />
            <span className="ac-body">
              <b>{s.title}</b>
              <span className="ac-foot"><span className="ac-info">{s.duration && <small>{s.duration}</small>}{s.priceAmount ? <PriceTag slug={s.slug} /> : null}</span><i aria-hidden="true">→</i></span>
            </span>
          </Link>
        </li>
      ))}
    </Carousel>
  );
}

// Home: add-ons that can be added to any package, and the expert consultations.
export function AddOnsBand() {
  const seen = new Set();
  const uniq = (kind) => SERVICES.filter((s) => s.kind === kind && s.status !== "soon" && !seen.has(s.slug) && seen.add(s.slug));
  const services = uniq("service");
  const experts = uniq("expert");
  return (
    <section className="section">
      <div className="container">
        <Head eyebrow="Add-ons" title="Add to any care package" text="Book these on their own, or add them to a package: individual services and consultations with experts." />
        <div className="addon-cols">
          <div>
            <h3>{KIND_LABEL.service}</h3>
            <AddonScroller items={services} />
          </div>
          <div>
            <h3>{KIND_LABEL.expert}</h3>
            <AddonScroller items={experts} />
          </div>
        </div>
      </div>
    </section>
  );
}

export function CityBand() {
  return (
    <section className="section">
      <div className="container city-band">
        <div>
          <p className="kicker">Where we operate</p>
          <h2>City by city, starting with Bengaluru</h2>
          <p className="sub" style={{ margin: ".75rem 0 0" }}>
            Little Heaven operates city by city so that every service is delivered properly. Right now, <b>all of our services are open in {OPEN_CITY}</b>. We'll open in more cities as we grow.
          </p>
        </div>
        <div>
          <p className="city-tag"><span className="dot" />Open now · {OPEN_CITY}</p>
          <ul className="chips">{AREA_PAGES.map((a) => <li key={a.slug}><Link href={`/areas/${a.slug}`}>{a.name}</Link></li>)}</ul>
          <p className="muted" style={{ marginTop: "1rem" }}>Not in Bengaluru? <a className="src" target="_blank" rel="noopener" href={wa("Hi Little Heaven, please let me know when you open in my city.")}>Tell us your city ↗</a></p>
        </div>
      </div>
    </section>
  );
}

export function GrowsWithYou() {
  return (
    <section className="section tint">
      <div className="container">
        <p className="kicker">The bigger vision</p>
        <p className="big-line">As the baby grows, Little Heaven grows with the family.</p>
        <p className="lead muted" style={{ maxWidth: "40rem" }}>
          A family might first join when their baby is very young. As the child grows, the same trusted support grows with them: Baby Care, Mom Care and Baby &amp; Mom Care, from newborn care to toddler care, from postnatal recovery to expert consultations, all in one place.</p>
      </div>
    </section>
  );
}

const HOME_QA = ["Which services are for me?", "What is Little Heaven?", "Do you offer services at home?", "What are add-ons?", "How do I book a service?", "Which cities do you operate in?"];
export const homeFaqs = () => HOME_QA.map((q) => faqs.find((f) => f[0] === q)).filter(Boolean);

export function QuickAnswers() {
  return (
    <section className="section">
      <div className="container narrow">
        <Head eyebrow="Quick answers" title="The short version" />
        {homeFaqs().map(([q, a]) => (
          <details key={q}><summary>{q}<Icon name="plus" size={20} /></summary><p>{a}</p></details>
        ))}
        <More href="/faq">VIEW ALL FAQS</More>
      </div>
    </section>
  );
}

export function Feel() {
  return (
    <section className="section tint">
      <div className="container">
        <Head eyebrow="What you can expect" title="Made for parents and families" />
        <ul className="feel">{feel.map((f) => <li key={f}>{f}</li>)}</ul>
      </div>
    </section>
  );
}

export function JournalTeaser() {
  const posts = publishedPosts().slice(0, 3);
  if (!posts.length) return null;
  return (
    <section className="section tint">
      <div className="container">
        <Head eyebrow="The Journal" title="For moms, for dads, for the little one" text="Warm, practical reading for the whole family." />
        <div className="post-grid">
          {posts.map((p) => (
            <Link key={p.slug} href={`/blog/${p.slug}`} className="post-card">
              {p.image && hasPhoto(p.image) && <div className="post-img"><Photo name={p.image} alt={photoAlt(p.image)} ratio="16 / 10" sizes="(min-width:768px) 33vw, 100vw" /></div>}
              <div className="post-body">
                <span className="badge">{TOPICS[p.topic]?.title}</span>
                <h3>{p.title}</h3>
                <p>{p.description}</p>
                <small>{fmtDate(p.date)} · {p.readMins} min read</small>
              </div>
            </Link>
          ))}
        </div>
        <More href="/blog">READ THE JOURNAL</More>
      </div>
    </section>
  );
}

export function CTA() {
  return (
    <section className="section">
      <div className="container cta-band">
        <h2>{BRAND.motto}</h2>
        <p>Baby Care, Mom Care, or both. Tell us what you need and we'll take it from there.</p>
        <div className="cta-row center-row">
          <Link className="btn btn-light" href="/#for-families">FIND A SERVICE</Link>
          <Link className="btn btn-ghost light" href="/book">ENQUIRE</Link>
        </div>
      </div>
    </section>
  );
}

export function More({ href, children }) {
  return <p className="more"><Link className="btn btn-ghost" href={href}>{children}</Link></p>;
}

/* ---------------- Category extras (guide, milestones, FAQs) ---------------- */

// Home: a compact five-step strip that links to the full page.
export function HowItWorks() {
  return (
    <section className="section tint">
      <div className="container">
        <Head eyebrow="How it works" title="Five easy steps, from first message to care at home" />
        <ol className="how-strip">
          {HOW_STEPS.map((st) => (
            <li key={st.title}>
              <span className="how-ico"><Icon name={st.icon} size={22} stroke={2} /></span>
              <h3>{st.title}</h3>
              <p className="muted">{st.short}</p>
            </li>
          ))}
        </ol>
        <More href="/how-it-works">SEE HOW IT WORKS</More>
      </div>
    </section>
  );
}

// Full page: a vertical timeline. Each step says who does it (you or us) and how long it takes.
export function HowTimeline() {
  return (
    <section className="section">
      <div className="container narrow">
        <ol className="how-tl">
          {HOW_STEPS.map((st, i) => (
            <li key={st.title} className={"who-" + st.who.toLowerCase()}>
              <span className="how-ico lg"><Icon name={st.icon} size={26} stroke={2} /><i>{i + 1}</i></span>
              <div className="how-card">
                <div className="how-meta"><span className="how-who">{st.who === "Together" ? "Together" : st.who === "You" ? "Your part" : "Our part"}</span><span className="how-time">{st.time}</span></div>
                <h2>{st.title}</h2>
                <p className="how-short">{st.short}</p>
                <p className="muted">{st.detail}</p>
              </div>
            </li>
          ))}
        </ol>
        <div className="cta-row center-row" style={{ marginTop: "2rem" }}>
          <Link className="btn" href="/book">SEND AN ENQUIRY</Link>
          <a className="btn btn-ghost" target="_blank" rel="noopener" href={wa("Hi Little Heaven, I would like to know more about your services.")}>CHAT ON WHATSAPP</a>
        </div>
      </div>
    </section>
  );
}

export function HowChoose() {
  return (
    <section className="section tint">
      <div className="container">
        <Head eyebrow="Not sure where to start?" title="Three ways to build your care" text="Mix and match. Most families start with a package and add what they need." />
        <div className="how-choose">
          {HOW_CHOOSE.map(([t, d, b], i) => (
            <article key={t} className="card">
              <span className="num">0{i + 1}</span>
              <h3>{t}</h3>
              <p className="muted">{d}</p>
              <p className="how-best">{b}</p>
            </article>
          ))}
        </div>
        <More href="/#for-families">BROWSE ALL SERVICES</More>
      </div>
    </section>
  );
}

export function HowPromises() {
  return (
    <section className="section">
      <div className="container">
        <Head eyebrow="Our promise" title="What you can count on, at every step" />
        <div className="how-promises">
          {HOW_PROMISES.map(([ic, t, d]) => (
            <div key={t}><span className="how-ico"><Icon name={ic} size={22} stroke={2} /></span><h3>{t}</h3><p className="muted">{d}</p></div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------------- Other pages ---------------- */

export function FAQ() {
  return (
    <section className="section" id="faq">
      <div className="container narrow">
        <Head eyebrow="FAQs" title="Questions, answered" />
        {faqs.map(([q, a]) => (
          <details key={q}><summary>{q}<Icon name="plus" size={20} /></summary><p>{a}</p></details>
        ))}
      </div>
    </section>
  );
}

export function AboutStory() {
  return (
    <>
      <section className="section">
        <div className="container narrow prose">
          <h2>The story behind Little Heaven</h2>
          <p>Parenthood is one of life's most beautiful journeys, but it can also be overwhelming. From the moment a baby joins a family, parents face new questions, responsibilities, decisions and experiences. They need guidance, trusted support, reliable services, meaningful activities and people they can depend on.</p>
          <p>Today, these needs are often scattered across different providers. Parents may have to search separately for a caregiver, mom recovery, doctor consults, classes and activities, and trusted products.</p>
          <p><b>We believe parenthood deserves something better.</b></p>
          <p>Little Heaven was created as a parenthood company, not only a caregiving service: one trusted place where families find care for the baby, care for mom, and services for both of you.</p>
          <p>We do not just want to help parents take care of their babies. We want to help families enjoy parenthood and give children opportunities to explore, learn and grow.</p>
        </div>
      </section>
      <section className="section tint">
        <div className="container narrow prose">
          <h2>What makes us different</h2>
          <p>Traditional providers often focus on one service or one stage of childcare. Little Heaven brings Baby Care, Mom Care and Baby &amp; Mom Care together in one place and builds a long-term relationship with families. Our focus is broader than childcare: it includes recovery, feeding, play, learning and the community around you.</p>
          <p>We operate city by city, and all of our services are open in {OPEN_CITY}. We serve families across {AREAS.join(", ")} and the rest of Bengaluru.</p>
        </div>
      </section>
      <section className="section">
        <div className="container narrow">
          <div className="philosophy">
            <h2>Parenting is not just about keeping a child healthy, safe and happy. It is also about helping them discover who they are, what they love and what they may want to become.</h2>
            <p style={{ marginTop: "1rem", color: "#DCE6F2" }}>Little Heaven wants to be a bridge between a child's curiosity and the opportunities that can help nurture it, while supporting parents and the whole family along the way.</p>
          </div>
        </div>
      </section>
    </>
  );
}

export function ContactInfo() {
  const rows = [
    ["WhatsApp", "Message our team", wa("Hi Little Heaven, I'd like to know more.")],
    ["Phone", CONTACT.phone, `tel:${CONTACT.phone.replace(/\s/g, "")}`],
    ["Email", CONTACT.email, `mailto:${CONTACT.email}`],
  ];
  return (
    <section className="section">
      <div className="container grid g4">
        {rows.map(([t, v, h]) => (
          <a key={t} href={h} className="card" target={t === "WhatsApp" ? "_blank" : undefined} rel="noopener">
            <p className="eyebrow">{t.toUpperCase()}</p><h3>{v}</h3>
          </a>
        ))}
        <div className="card"><p className="eyebrow">HOURS</p><h3>{CONTACT.hours}</h3><p className="muted">{CONTACT.area}</p></div>
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="footer">
      <div className="container foot-grid">
        <div>
          <Logo light />
          <p>{BRAND.tagline} {BRAND.motto}</p>
          <p className="floc">{CITY_LINE}</p>
          <p className="faddr"><b>{COMPANY.legal}</b><br />{COMPANY.address}<br />GSTIN: {COMPANY.gst}</p>
        </div>
        <div className="flinks f-fam">
          <h3>Choose your care</h3>
          <div className="f-pills">
            {AUDIENCES.map((a) => <Link key={a.slug} href={`/for/${a.slug}`}>{NAV_LABEL[a.slug]}</Link>)}
          </div>
        </div>
        <div className="flinks f-svc">
          <h3>All services</h3>
          {AUDIENCES.map((a) => (
            <div key={a.slug} className="f-grp">
              <h4><Link href={`/for/${a.slug}`}>{a.title}</Link></h4>
              <div className="f-topics">
                {servicesFor(a.slug).filter((s) => s.audiences[0] === a.slug).map((s) => <Link key={s.slug} href={`/guide/${s.slug}`}>{s.title}</Link>)}
              </div>
            </div>
          ))}
        </div>
        <div className="flinks f-co">
          <h3>Company</h3>
          <div className="f-list">
            <Link href="/">Home</Link>
            <Link href="/packages">All packages</Link>
            <Link href="/about">About us</Link>
            <Link href="/blog">Journal</Link>
            <Link href="/ages">Care by age</Link>
            <Link href="/areas">Areas we serve</Link>
            <Link href="/how-it-works">How it works</Link>
            <Link href="/faq">FAQs</Link>
            <Link href="/contact">Contact</Link>
            <Link href="/book">Book now</Link>
            <Link href="/book">Enquire</Link>
          </div>
          <h3>Legal</h3>
          <div className="f-list">
            <Link href="/privacy">Privacy policy</Link>
            <Link href="/terms">Terms of service</Link>
          </div>
        </div>
        <div className="flinks f-contact">
          <h3>Contact</h3>
          <div className="f-tiles">
            <a className="fc" href={`tel:${CONTACT.phone.replace(/\s/g, "")}`}><span className="fl">Call</span><span className="ft">{CONTACT.phone}</span></a>
            <a className="fc" href={`mailto:${CONTACT.email}`}><span className="fl">Email</span><span className="ft">{CONTACT.email}</span></a>
            <a className="fc" href={wa("Hi Little Heaven, I'd like to know more.")} target="_blank" rel="noopener"><span className="fl">WhatsApp</span><span className="ft">Message our team</span></a>
            <p className="fc plain"><span className="fl">City</span><span className="ft">{OPEN_CITY}</span></p>
          </div>
        </div>
      </div>
      <div className="container areas">
        <h3>Care by your child's age</h3>
        <p>{AGE_STAGES.map((a, i) => <span key={a.slug}>{i > 0 && " · "}<Link href={`/ages/${a.slug}`}>{a.label}</Link></span>)}</p>
      </div>
      <div className="container areas">
        <h3>Popular near you</h3>
        <p>{[["baby-massage", "indiranagar"], ["postnatal-massage", "koramangala"], ["night-nanny-support", "hsr-layout"], ["newborn-infant-care", "whitefield"], ["breastfeeding", "jayanagar"], ["postnatal-mother-care", "jp-nagar"], ["hourly-babysitting", "marathahalli"], ["baby-and-mom-care", "bellandur"], ["postpartum-physiotherapy", "sarjapur-road"], ["paediatrician", "hebbal"], ["baby-bathing-hygiene", "yelahanka"], ["toddler-childcare", "electronic-city"]]
          .map(([s, a]) => ({ s: getService(s), a: AREA_PAGES.find((x) => x.slug === a) })).filter((x) => x.s && x.a)
          .map((x, i) => <span key={x.s.slug + x.a.slug}>{i > 0 && " · "}<Link href={`/areas/${x.a.slug}/${x.s.slug}`}>{x.s.title} in {x.a.name}</Link></span>)}</p>
      </div>
      <div className="container areas">
        <h3>Serving families across</h3>
        <p>{AREA_PAGES.map((a, i) => <span key={a.slug}>{i > 0 && " · "}<Link href={`/areas/${a.slug}`}>{a.name}</Link></span>)}</p>
      </div>
      <p className="container fine">© 2026 {COMPANY.legal} Our services do not replace emergency medical care.</p>
    </footer>
  );
}
