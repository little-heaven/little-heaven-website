import Link from "next/link";
import Icon from "./Icon";
import Logo from "./Logo";
import Illo from "./Illo";
import Photo, { hasPhoto } from "./Photo";
import { photoAlt } from "@/lib/photos";
import BookForm, { PlanButton } from "./BookForm";
import Breadcrumbs from "./Breadcrumbs";
import { AUDIENCES, servicesFor } from "@/lib/audience";
import {
  BRAND, categories, pillars, journey, feel, faqs, trials, packages, addons, nannySteps, nannyTrust,
  inr, wa, CONTACT, COMPANY, AREAS, OPEN_CITY, CITY_LINE, actionOf, ACTION_LABEL,
} from "@/lib/data";
import { content, generalSteps, DISCLAIMER } from "@/lib/content";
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
export function PageHero({ title, em, text, eyebrow, image, crumbs }) {
  const photo = image && hasPhoto(image);
  return (
    <section className="page-hero">
      <div className={"container" + (photo ? " ph-grid" : "")}>
        <div>
          {crumbs && <Breadcrumbs items={crumbs} />}
          {eyebrow && <p className="kicker">{eyebrow}</p>}
          <h1>{title} {em}</h1>
          {text && <p className="lead">{text}</p>}
        </div>
        {photo && <div className="ph-photo"><Photo name={image} alt={photoAlt(image)} ratio="4 / 3" priority sizes="(min-width:768px) 40vw, 100vw" /></div>}
      </div>
    </section>
  );
}

/* ---------------- Home ---------------- */

export function Hero() {
  const photo = hasPhoto("hero");
  return (
    <section className="hero" id="top">
      <div className={"container hero-grid" + (photo ? " with-photo" : "")}>
        <div>
          <p className="kicker">The parenthood company · {OPEN_CITY}</p>
          <h1>{BRAND.tagline}</h1>
          <p className="lead">{BRAND.welcome}</p>
          <div className="cta-row">
            <Link className="btn" href="/#for-families">EXPLORE SERVICES</Link>
            <Link className="btn btn-ghost" href="/contact?mode=enquire#book">ENQUIRE</Link>
          </div>
          <p className="city-pill"><span className="dot" />Now open in {OPEN_CITY}. All services available.</p>
        </div>
        {photo && <div className="hero-photo"><Photo name="hero" alt={photoAlt("hero")} ratio="4 / 5" priority /></div>}
      </div>
      <div className="container facts">
        <div><b>Care.</b><span>Trusted support for baby and mother</span></div>
        <div><b>Discover.</b><span>Find what each child loves</span></div>
        <div><b>Nurture.</b><span>Classes, mentors and experiences</span></div>
        <div><b>Grow.</b><span>Together, at every stage</span></div>
      </div>
    </section>
  );
}

// Home: three doors (baby, mom, baby & mom). Each door lists its top services with links to their full pages.
export function FamilyDoors() {
  return (
    <section className="section tint" id="for-families">
      <div className="container">
        <Head eyebrow="Start with your family" title="Find what fits you" text="Every service is tagged for baby, mom, or both. Choose a door to see what's included, what isn't, and how to book." />
        <div className="door-grid">
          {AUDIENCES.map((a) => {
            const items = servicesFor(a.slug).filter((s) => s.status === "available").slice(0, 5);
            return (
              <article key={a.slug} className="door">
                <p className="kicker">For</p>
                <h3>{a.title}</h3>
                <p className="muted">{a.rule}</p>
                <ul className="door-list">
                  {items.map((s) => <li key={s.slug}><Link href={`/guide/${s.slug}`}>{s.title}</Link></li>)}
                </ul>
                <Link className="btn btn-ghost door-btn" href={`/for/${a.slug}`}>SEE ALL FOR {a.title.toUpperCase()}</Link>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export function Pillars() {
  return (
    <section className="section">
      <div className="container">
        <Head eyebrow="What we are" title="A world around parenthood" text="Little Heaven brings baby care, mother wellness, expert consultations, developmental activities, family experiences and community together in one trusted place." />
        <div className="pillars">
          {pillars.map((p) => {
            const cats = categories.filter((c) => c.pillar === p.id);
            return (
              <article key={p.id} className="pillar">
                {hasPhoto(`pillar-${p.id}`) && <Photo name={`pillar-${p.id}`} alt={photoAlt(`pillar-${p.id}`)} ratio="4 / 3" sizes="(min-width:768px) 33vw, 100vw" />}
                <h3>{p.title}</h3>
                <p className="muted">{p.text}</p>
                <p>{cats.map((c, i) => (
                  <span key={c.slug}>{i > 0 && " · "}<Link href={`/services/${c.slug}`}>{c.title}</Link></span>
                ))}</p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

const NEEDS = [
  { label: "A nanny", sub: "Trial from ₹3,499", icon: "nanny", cat: "baby-care", href: "/services/baby-care#nanny-care" },
  { label: "Mum recovery", sub: "Postnatal care", icon: "mum", cat: "mother-wellness", href: "/services/mother-wellness" },
  { label: "Doctor advice", sub: "Online, ₹1,999", icon: "doctor", cat: "consultations", href: "/services/consultations" },
  { label: "Toddler play", sub: "Classes & activities", icon: "toddler", cat: "play-and-learning", href: "/services/play-and-learning" },
  { label: "Kids' interests", sub: "Sports, arts & more", icon: "childrens-interests", cat: "childrens-interests", href: "/services/childrens-interests" },
  { label: "Meet parents", sub: "Circles & talks", icon: "parents", cat: "community", href: "/services/community" },
];

export function StartHere() {
  return (
    <section className="starthere" aria-label="What do you need today?">
      <div className="container">
        <h2 className="h-sm">What do you need today?</h2>
        <div className="need-row">
          {NEEDS.map((n) => (
            <Link key={n.label} href={n.href} className="need">
              <span className="need-photo">
                {hasPhoto(`cat-${n.cat}`) && <Photo name={`cat-${n.cat}`} alt={photoAlt(`cat-${n.cat}`)} ratio="4 / 3" sizes="180px" />}
                <span className="tile-badge"><Illo name={n.icon} size={36} /></span>
              </span>
              <b>{n.label}</b><small>{n.sub}</small>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

// Short status line for a category tile: price if there is one, else the action.
function tileStatus(c) {
  if (c.services.every((s) => s.status === "soon")) return { text: "Coming soon", soon: true };
  const prices = c.services.map((s) => s.price).filter(Boolean);
  if (c.slug === "baby-care") prices.push(...trials.map((t) => t.price));
  return prices.length ? { text: `From ${inr(Math.min(...prices))}` } : { text: "Enquire" };
}

export function Services() {
  return (
    <section className="section tint" id="services">
      <div className="container">
        <Head eyebrow="Services" title="Everything in one place" text="Tap an area to see what's available and how to book." />
        <div className="tile-grid">
          {categories.map((c) => {
            const st = tileStatus(c);
            return (
              <Link key={c.slug} href={`/services/${c.slug}`} className="tile">
                <span className="tile-photo">
                  {hasPhoto(`cat-${c.slug}`) && <Photo name={`cat-${c.slug}`} alt={photoAlt(`cat-${c.slug}`)} ratio="4 / 3" sizes="(min-width:900px) 22vw, (min-width:640px) 30vw, 46vw" />}
                  <span className="tile-badge"><Illo name={c.slug} size={44} /></span>
                </span>
                <h3>{c.title}</h3>
                <p className="muted">{c.short}</p>
                <span className={"tile-chip" + (st.soon ? " soon" : "")}>{st.text}</span>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}

// "Popular with new parents": quick list, each row has one clear action (like a transaction list).
const POPULAR = [
  { trial: 0, icon: "baby-care", sub: "4-day trial, daytime care" },
  { trial: 1, icon: "baby-care", sub: "4-day trial, including nights" },
  { cat: "consultations", id: "consult", sub: "Video consult from home" },
  { cat: "mother-wellness", id: "postnatal-care", sub: "Recovery support at home" },
  { cat: "play-and-learning", id: "toddler", sub: "Play-led programmes" },
  { cat: "products", id: "essentials", sub: "Launching soon" },
];

export function PopularList() {
  const rows = POPULAR.map((p) => {
    if (p.trial !== undefined) {
      const t = trials[p.trial];
      return { key: t.id, icon: p.icon, title: `${t.name} trial`, sub: p.sub, price: inr(t.price), mode: "book", href: `/contact?plan=${encodeURIComponent(t.plan)}&mode=book#book` };
    }
    const c = categories.find((x) => x.slug === p.cat);
    const sv = c.services.find((x) => x.id === p.id);
    const mode = actionOf(sv);
    return {
      key: sv.id, icon: c.slug, title: sv.title, sub: p.sub, price: sv.price ? inr(sv.price) : "", mode,
      href: mode === "notify" ? wa(`Hi Little Heaven, please notify me when ${sv.title} launches.`) : `/contact?plan=${encodeURIComponent(`${c.title} – ${sv.title}`)}&mode=${mode}#book`,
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
              <Illo name={r.icon} size={44} />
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
        <Head eyebrow="Discovering every child's potential" title="From first milestones to first passions"
          text="Every child is unique. We help parents notice what a child enjoys and connect them with suitable activities, instructors and mentors. Never to label a child, only to offer exposure and encouragement so they can find their own path." />
        <ol className="journey">
          {journey.map(([t, d], i) => (
            <li key={t}><span className="num">0{i + 1}</span><h3>{t}</h3><p className="muted">{d}</p></li>
          ))}
        </ol>
        {!compact && <More href="/services/childrens-interests">SEE CHILDREN'S INTERESTS</More>}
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
          A family might first join when their baby is very young. As the child grows, they can keep finding care and wellness support, developmental activities, learning and hobby opportunities, community experiences, family assistance and carefully selected products, all in one place.
        </p>
      </div>
    </section>
  );
}

export function EssentialsSoon() {
  return (
    <section className="section">
      <div className="container soon-band">
        <div>
          <span className="badge" style={{ background: "#fff", color: "#142D52" }}>Coming soon</span>
          <h2 style={{ marginTop: ".75rem" }}>Mother &amp; Baby Essentials</h2>
        </div>
        <div>
          <p>A carefully selected range of trusted products for mothers and babies. Message us and we'll tell you the moment it's ready.</p>
          <p style={{ marginTop: "1rem" }}>
            <a className="btn btn-light" target="_blank" rel="noopener" href={wa("Hi Little Heaven, please notify me when Mother & Baby Essentials launches.")}>NOTIFY ME</a>
          </p>
        </div>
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
        <More href="/faq">SEE ALL FAQS</More>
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
        <Head eyebrow="The Journal" title="For mums, for dads, for the little one" text="Warm, practical reading for the whole family." />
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
        <p>From caring for your little one to discovering their interests, nurturing their talents and creating meaningful family experiences, we're here for every step of parenthood.</p>
        <div className="cta-row center-row">
          <Link className="btn btn-light" href="/#for-families">EXPLORE SERVICES</Link>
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

export function ServiceRows({ category }) {
  return (
    <section className="section">
      <div className="container">
        <div className="rows">
          {category.services.map((s) => (
            <article key={s.id} id={s.id} className="svc">
              <div className="svc-title">
                <span className="svc-ill"><Illo name={category.slug} size={60} /><span className="svc-badge"><Icon name={s.icon || category.icon} size={15} stroke={2.2} /></span></span>
                <div>
                  <h3>{s.title}</h3>
                  {s.status === "soon" ? <span className="badge soon">Coming soon</span> : <span className="badge">Available</span>}
                </div>
              </div>
              <div>
                <p className="muted">{s.text}</p>
                {s.points && <ul className="plain" style={{ marginBottom: 0 }}>{s.points.map((x) => <li key={x}>{x}</li>)}</ul>}
              </div>
              <div className="svc-actions">
                {s.price && <p className="price sm">{inr(s.price)}</p>}
                {s.priceNote && <p className="muted">{s.priceNote}</p>}
                {!s.price && !s.priceNote && s.status !== "soon" && <p className="muted">Pricing on enquiry</p>}
                {s.status === "soon"
                  ? <a className="btn btn-ghost" target="_blank" rel="noopener" href={wa(`Hi Little Heaven, please notify me when ${s.title} launches.`)}>NOTIFY ME</a>
                  : s.detail
                    ? <Link className="btn" href="#nanny-care">SEE TRIALS &amp; PACKAGES</Link>
                    : <PlanButton plan={`${category.title} – ${s.title}`} mode={actionOf(s)} className={"btn" + (actionOf(s) === "enquire" ? " btn-ghost" : "")}>{ACTION_LABEL[actionOf(s)]}</PlanButton>}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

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
        <Head eyebrow="Care packages" title="Three levels of care" text="Each package builds on the one before. We'll share pricing on a quick call." />
        <div className="rows">
          {packages.map((p) => (
            <article key={p.n} id={`package-${p.n}`} className="row">
              <div className="row-title"><span className="num">0{p.n}</span><h3>{p.title}</h3></div>
              <ul className="plain">{p.points.map((x) => <li key={x}>{x}</li>)}</ul>
              <PlanButton plan={p.plan} mode="enquire" className="btn btn-ghost">ENQUIRE FOR A QUOTE</PlanButton>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Addons() {
  return (
    <section className="section tint" id="addons">
      <div className="container">
        <Head eyebrow="Add-ons" title="Expert support, when you need it" text="Add to any trial or package." />
        <div className="rows">
          {addons.map((a) => (
            <article key={a.id} className="row">
              <div className="row-title"><h3>{a.title}</h3></div>
              <p className="muted">{a.text}</p>
              <p className="price sm">{inr(a.price)}</p>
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

export function Guide({ slug }) {
  const c = content[slug];
  if (!c?.facts) return null;
  return (
    <section className="section">
      <div className="container">
        <Head eyebrow="Good to know" title={c.factsTitle} />
        <div className="facts-grid">
          {c.facts.map((x) => (
            <article key={x.title} className="fact">
              <h3>{x.title}</h3>
              <p>{x.text}</p>
              <a className="src" href={x.src[1]} target="_blank" rel="noopener">Source: {x.src[0]} ↗</a>
            </article>
          ))}
        </div>
        {c.tips && (
          <div className="tips">
            <h3>{c.tips.title}</h3>
            <ul className="plain">{c.tips.items.map((t) => <li key={t}>{t}</li>)}</ul>
          </div>
        )}
        <p className="fine-print">{DISCLAIMER}</p>
      </div>
    </section>
  );
}

export function Milestones({ slug }) {
  const m = content[slug]?.milestones;
  if (!m) return null;
  return (
    <section className="section tint">
      <div className="container">
        <Head eyebrow="Watching them grow" title={m.title} text={m.text} />
        <ul className="chips">{m.ages.map((a) => <li key={a}>{a}</li>)}</ul>
        <p style={{ marginTop: "1.5rem" }}><a className="src" href={m.src[1]} target="_blank" rel="noopener">Source: {m.src[0]} ↗</a></p>
      </div>
    </section>
  );
}

export function CategoryFAQ({ slug }) {
  const faqs = content[slug]?.faqs;
  if (!faqs) return null;
  return (
    <section className="section">
      <div className="container narrow">
        <Head eyebrow="FAQs" title="Common questions" />
        {faqs.map(([q, a]) => (
          <details key={q}><summary>{q}<Icon name="plus" size={20} /></summary><p>{a}</p></details>
        ))}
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
          <p>Today, these needs are often scattered across different providers. Parents may have to search separately for childcare, baby and mother wellness, consultations, developmental activities, trusted products, grooming, learning opportunities and family support.</p>
          <p><b>We believe parenthood deserves something better.</b></p>
          <p>Little Heaven was created not simply as a nanny service provider, but as a parenthood company: a trusted ecosystem where families can discover, access and experience support throughout their parenting journey.</p>
          <p>We do not just want to help parents take care of their babies. We want to help families enjoy parenthood and give children opportunities to explore, learn and grow.</p>
        </div>
      </section>
      <section className="section tint">
        <div className="container narrow prose">
          <h2>What makes us different</h2>
          <p>Traditional providers often focus on one service or one stage of childcare. Little Heaven brings multiple parenting needs together in one trusted ecosystem and builds a long-term relationship with families. Our focus is broader than childcare: it includes care, wellness, childhood development, discovery of interests, skill-building, family lifestyle and meaningful experiences.</p>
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
    ["WhatsApp", "Chat with our team", wa("Hi Little Heaven, I'd like to know more.")],
    ["Phone", CONTACT.phone, `tel:${CONTACT.phone.replace(/\s/g, "")}`],
    ["Email", CONTACT.email, `mailto:${CONTACT.email}`],
  ];
  return (
    <section className="section">
      <div className="container grid g3">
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
          <p className="floc"><Icon name="pin" size={16} stroke={2} /> {CITY_LINE}</p>
          <p className="faddr"><b>{COMPANY.legal}</b><br />{COMPANY.address}<br />GSTIN: {COMPANY.gst}</p>
        </div>
        <div className="flinks">
          <h4>For your family</h4>
          {AUDIENCES.map((a) => <Link key={a.slug} href={`/for/${a.slug}`}>For {a.title}</Link>)}
          <h4>Service areas</h4>
          {categories.map((c) => <Link key={c.slug} href={`/services/${c.slug}`}>{c.title}</Link>)}
        </div>
        <div className="flinks">
          <h4>Company</h4>
          <Link href="/">Home</Link>
          <Link href="/about">About us</Link>
          <Link href="/blog">The Journal</Link>
          <Link href="/faq">FAQs</Link>
          <Link href="/contact">Contact</Link>
          <Link href="/contact?mode=book#book">Book a service</Link>
          <Link href="/contact?mode=enquire#book">Make an enquiry</Link>
          <h4>Legal</h4>
          <Link href="/privacy">Privacy policy</Link>
          <Link href="/terms">Terms of service</Link>
        </div>
        <div className="flinks">
          <h4>Contact</h4>
          <a className="fc" href={`tel:${CONTACT.phone.replace(/\s/g, "")}`}><span className="fi"><Icon name="phone" size={18} stroke={2} /></span>{CONTACT.phone}</a>
          <a className="fc" href={`mailto:${CONTACT.email}`}><span className="fi"><Icon name="mail" size={18} stroke={2} /></span>{CONTACT.email}</a>
          <a className="fc" href={wa("Hi Little Heaven, I'd like to know more.")} target="_blank" rel="noopener"><span className="fi wa"><Icon name="whatsapp" size={18} /></span>WhatsApp us</a>
          <p className="fc plain"><span className="fi"><Icon name="pin" size={18} stroke={2} /></span>{OPEN_CITY}</p>
        </div>
      </div>
      <div className="container areas">
        <h4>Serving families across</h4>
        <p>{AREAS.join(" · ")}</p>
      </div>
      <p className="container fine">© 2026 {COMPANY.legal}. Our services do not replace emergency medical care.</p>
    </footer>
  );
}
