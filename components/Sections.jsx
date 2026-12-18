import Link from "next/link";
import Image from "next/image";
import Icon from "./Icon";
import Logo from "./Logo";
import Photo, { hasPhoto } from "./Photo";
import { photoAlt } from "@/lib/photos";
import BookForm, { PlanButton } from "./BookForm";
import Breadcrumbs from "./Breadcrumbs";
import { AUDIENCES, NAV_LABEL, SERVICES, servicesFor, getService, priceFrom, actionOf, ACTION_LABEL, planOf } from "@/lib/audience";
import ServiceArt from "./ServiceArt";
import {
  BRAND, journey, feel, faqs, trials, packages, nannySteps, nannyTrust,
  inr, wa, CONTACT, COMPANY, AREAS, OPEN_CITY, CITY_LINE,
} from "@/lib/data";
import { generalSteps } from "@/lib/content";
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
export function PageHero({ title, em, text, eyebrow, image, crumbs, price }) {
  const photo = image && hasPhoto(image);
  return (
    <section className="page-hero">
      <div className={"container" + (photo ? " ph-grid" : "")}>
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

// Home: three doors (baby, mom, baby & mom). Each door lists its top services with links to their full pages.
// Services featured on each home door. Each service appears on one door only, so nothing repeats on the home page.
const DOOR_SERVICES = {
  baby: ["nanny-care", "baby-massage", "baby-hydrotherapy", "baby-sleep-consult", "cognitive-play"],
  mom: ["postnatal-massage", "breastfeeding", "postnatal-movement"],
  "baby-and-mom": ["nutrition", "online-consult", "parent-baby-workshops", "parent-circles", "family-days"],
};

// Home: the three care groups. Each door lists its main services with links to their pages.
export function FamilyDoors() {
  return (
    <section className="section tint" id="for-families">
      <div className="container">
        <Head eyebrow="Our care" title="Choose the care you need" text="Three care groups, one page per service. Each service shows what is included, what is not, and how to book." />
        <div className="door-grid">
          {AUDIENCES.map((a) => {
            const items = DOOR_SERVICES[a.slug].map(getService);
            return (
              <article key={a.slug} className="door">
                <h3>{a.title}</h3>
                <p className="muted">{a.intro}</p>
                <ul className="door-list">
                  {items.map((s) => <li key={s.slug}><Link href={`/guide/${s.slug}`}>{s.title}</Link></li>)}
                </ul>
                <Link className="btn btn-ghost door-btn" href={`/for/${a.slug}`}>VIEW ALL {a.title.toUpperCase()}</Link>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

// Home: the services families book most often, each with one clear action.
const POPULAR = [
  { slug: "nanny-care", trial: 0, sub: "4-day trial, daytime care" },
  { slug: "nanny-care", trial: 1, sub: "4-day trial, including nights" },
  { slug: "online-consult", sub: "Video consult from home" },
  { slug: "postnatal-massage", sub: "Recovery support at home" },
  { slug: "toddler-programmes", sub: "Play-led group sessions" },
  { slug: "essentials", sub: "Launching soon" },
];

export function PopularList() {
  const rows = POPULAR.map((p) => {
    const sv = getService(p.slug);
    if (p.trial !== undefined) {
      const t = trials[p.trial];
      return { key: t.id, slug: p.slug, title: `${t.name} trial`, sub: p.sub, price: inr(t.price), mode: "book", href: `/contact?plan=${encodeURIComponent(t.plan)}&mode=book#book` };
    }
    const mode = actionOf(sv);
    const pf = priceFrom(sv.slug);
    return {
      key: sv.slug, slug: sv.slug, title: sv.title, sub: p.sub, price: pf?.value ? `from ${pf.value}` : "", mode,
      href: mode === "notify" ? wa(`Hi Little Heaven, please notify me when ${sv.title} launches.`) : `/contact?plan=${encodeURIComponent(planOf(sv))}&mode=${mode}#book`,
      ext: mode === "notify",
    };
  });
  return (
    <section className="section">
      <div className="container narrow">
        <Head eyebrow="Popular" title="Popular with new parents" />
        <ul className="pop-list">
          {rows.map((r) => (
            <li key={r.key}>
              <span className="pop-img"><ServiceArt slug={r.slug} size="sm" /></span>
              <div className="pop-t"><b>{r.title}</b><small>{r.sub}{r.price && ` · ${r.price}`}</small></div>
              {r.ext
                ? <a className="pop-act soon" target="_blank" rel="noopener" href={r.href}>{ACTION_LABEL[r.mode]}</a>
                : <Link className={"pop-act " + r.mode} href={r.href}>{ACTION_LABEL[r.mode]}</Link>}
            </li>
          ))}
        </ul>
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
          <ul className="chips">{AREAS.map((a) => <li key={a}>{a}</li>)}</ul>
          <p className="muted" style={{ marginTop: "1rem" }}>Not in Bengaluru? <a className="src" target="_blank" rel="noopener" href={wa("Hi Little Heaven, please let me know when you open in my city.")}>Tell us your city ↗</a></p>
        </div>
      </div>
    </section>
  );
}

export function Discovery({ compact = false }) {
  return (
    <section className="section" id="discover">
      <div className="container">
        <Head eyebrow="Baby Care · Growing up" title="From first milestones to first passions"
          text="Every child is different. Through play, sports, arts and skill classes, we help you notice what your child enjoys and connect them with the right class, coach or mentor. We never label a child. We offer tasters and encouragement so they can find their own path." />
        <ol className="journey">
          {journey.map(([t, d], i) => (
            <li key={t}><span className="num">0{i + 1}</span><h3>{t}</h3><p className="muted">{d}</p></li>
          ))}
        </ol>
        {!compact && <More href="/for/baby">VIEW BABY CARE</More>}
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
          A family might first join when their baby is very young. As the child grows, the same trusted support grows with them: Baby Care, Mom Care and Baby &amp; Mom Care, from newborn care to play, sports, arts and new skills, all in one place.</p>
      </div>
    </section>
  );
}

const HOME_QA = ["Which services are for me?", "What is Little Heaven?", "Do you offer services at home?", "How does the nanny trial work?", "How do I book a service?", "Which cities do you operate in?"];
export const homeFaqs = () => HOME_QA.map((q) => faqs.find((f) => f[0] === q)).filter(Boolean);

export function QuickAnswers() {
  return (
    <section className="section">
      <div className="container narrow">
        <Head eyebrow="Quick answers" title="The short version" />
        <dl className="qa">
          {homeFaqs().map(([q, a]) => (
            <div key={q}><dt>{q}</dt><dd>{a}</dd></div>
          ))}
        </dl>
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
          <Link className="btn btn-ghost light" href="/contact?mode=enquire#book">ENQUIRE NOW</Link>
        </div>
      </div>
    </section>
  );
}

export function More({ href, children }) {
  return <p className="more"><Link className="btn btn-ghost" href={href}>{children}</Link></p>;
}

/* ---------------- Service category page ---------------- */

export function NannyCare() {
  return (
    <>
      <section className="section tint" id="nanny-care">
        <div className="container">
          <Head eyebrow="Nanny care" title="Calm, trained hands for your newborn"
            text="Background-verified nannies for day and 24-hour care at home. Start with a 4-day trial, then choose the package that fits your family." />
          <ol className="steps">
            {nannySteps.map(([t, d], i) => (
              <li key={t}><span className="num">0{i + 1}</span><h3>{t}</h3><p className="muted">{d}</p></li>
            ))}
          </ol>
        </div>
      </section>
      <Trial />
      <Packages />
      <section className="section">
        <div className="container">
          <Head eyebrow="Why families trust our nannies" title="What you can count on" />
          <div className="why">
            {nannyTrust.map(([t, d]) => <div key={t}><h3>{t}</h3><p className="muted">{d}</p></div>)}
          </div>
        </div>
      </section>
      <Addons />
    </>
  );
}

export function Trial() {
  return (
    <section className="section" id="trial">
      <div className="container">
        <Head eyebrow="Start here" title="Try us for 4 days" text="Meet your nanny, see the routine, then decide. Both trials are valid for 4 days." />
        <div className="grid g2">
          {trials.map((t) => (
            <article key={t.id} id={t.id} className={"card trial" + (t.popular ? " dark" : "")}>
              <h3>{t.name}</h3>
              <p className="muted">{t.sub}</p>
              <p className="price">{inr(t.price)} <small>for 4 days</small></p>
              <ul className="plain">{t.points.map((p) => <li key={p}>{p}</li>)}</ul>
              <PlanButton plan={t.plan} mode="book" className={"btn" + (t.popular ? " btn-light" : "")}>BOOK THIS TRIAL</PlanButton>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Packages() {
  return (
    <section className="section tint" id="packages">
      <div className="container">
        <Head eyebrow="Care packages" title="Three levels of care" text="Each package builds on the one before. We share pricing on a quick call." />
        <div className="rows">
          {packages.map((p) => (
            <article key={p.n} id={`package-${p.n}`} className="row">
              <div className="row-title"><span className="num">0{p.n}</span><h3>{p.title}</h3></div>
              <ul className="plain">{p.points.map((x) => <li key={x}>{x}</li>)}</ul>
              <PlanButton plan={p.plan} mode="enquire" className="btn btn-ghost">ENQUIRE NOW</PlanButton>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Addons() {
  const items = ["nutrition", "online-consult"].map(getService);
  return (
    <section className="section tint" id="addons">
      <div className="container">
        <Head eyebrow="Add a consultation" title="Expert advice, when you need it" text="Add either of these to any trial or package." />
        <div className="rows">
          {items.map((a) => (
            <article key={a.slug} className="row">
              <div className="row-title"><h3>{a.title}</h3></div>
              <p className="muted">{a.short}</p>
              <div>
                <p className="price sm">{priceFrom(a.slug).value}</p>
                <Link className="btn btn-ghost" href={`/guide/${a.slug}`}>VIEW DETAILS</Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------------- Category extras (guide, milestones, FAQs) ---------------- */

export function HowItWorks() {
  return (
    <section className="section tint">
      <div className="container">
        <Head eyebrow="How it works" title="Simple, from first message" />
        <ol className="steps">
          {generalSteps.map(([t, d], i) => (
            <li key={t}><span className="num">0{i + 1}</span><h3>{t}</h3><p className="muted">{d}</p></li>
          ))}
        </ol>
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

export function Book() {
  return (
    <section className="section tint" id="book">
      <div className="container narrow">
        <Head eyebrow="Book or enquire" title="Let's get you started" text="Book a fixed-price service, or send an enquiry and we'll come back with details. Either way, we continue on WhatsApp." />
        <BookForm />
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
          <p>Today, these needs are often scattered across different providers. Parents may have to search separately for a nanny, mom recovery, doctor consults, classes and activities, and trusted products.</p>
          <p><b>We believe parenthood deserves something better.</b></p>
          <p>Little Heaven was created as a parenthood company, not only a nanny service: one trusted place where families find care for the baby, care for mom, and services for both of you.</p>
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

// Services linked from the footer (every other service is reachable from its care group page).
const FOOT_SERVICES = ["nanny-care", "baby-massage", "baby-sleep-consult", "postnatal-massage", "breastfeeding", "nutrition", "online-consult", "parent-circles"];

export function Footer() {
  return (
    <footer className="footer">
      <div className="container foot-grid">
        <div>
          <Logo light />
          <p>{BRAND.tagline} {BRAND.motto}</p>
          <p className="floc"><Icon name="pin" size={16} stroke={2} /> {CITY_LINE}</p>
          <p className="faddr"><b>{COMPANY.legal}</b><br />{COMPANY.address}<br />GSTIN: {COMPANY.gst}</p>
        </div>
        <div className="flinks f-fam">
          <h3>Choose your care</h3>
          <div className="f-pills">
            {AUDIENCES.map((a) => <Link key={a.slug} href={`/for/${a.slug}`}>{NAV_LABEL[a.slug]}</Link>)}
          </div>
          <h3>Popular services</h3>
          <div className="f-topics">
            {FOOT_SERVICES.map((slug) => <Link key={slug} href={`/guide/${slug}`}>{getService(slug).title}</Link>)}
          </div>
        </div>
        <div className="flinks f-co">
          <h3>Company</h3>
          <div className="f-list">
            <Link href="/">Home</Link>
            <Link href="/about">About us</Link>
            <Link href="/blog">Journal</Link>
            <Link href="/faq">FAQs</Link>
            <Link href="/contact">Contact</Link>
            <Link href="/contact?mode=book#book">Book now</Link>
            <Link href="/contact?mode=enquire#book">Enquire</Link>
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
            <a className="fc" href={`tel:${CONTACT.phone.replace(/\s/g, "")}`}><span className="fi"><Icon name="phone" size={18} stroke={2} /></span><span className="ft">{CONTACT.phone}</span><span className="fs">Call</span></a>
            <a className="fc" href={`mailto:${CONTACT.email}`}><span className="fi"><Icon name="mail" size={18} stroke={2} /></span><span className="ft">{CONTACT.email}</span><span className="fs">Email</span></a>
            <a className="fc" href={wa("Hi Little Heaven, I'd like to know more.")} target="_blank" rel="noopener"><span className="fi wa"><Icon name="whatsapp" size={18} /></span><span className="ft">WhatsApp us</span><span className="fs">WhatsApp</span></a>
            <p className="fc plain"><span className="fi"><Icon name="pin" size={18} stroke={2} /></span><span className="ft">{OPEN_CITY}</span></p>
          </div>
        </div>
      </div>
      <div className="container areas">
        <h3>Serving families across</h3>
        <p>{AREAS.join(" · ")}</p>
      </div>
      <p className="container fine">© 2026 {COMPANY.legal}. Our services do not replace emergency medical care.</p>
    </footer>
  );
}
