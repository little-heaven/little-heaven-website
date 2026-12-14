import Link from "next/link";
import Icon from "./Icon";
import Logo from "./Logo";
import Photo, { hasPhoto } from "./Photo";
import BookForm, { PlanButton } from "./BookForm";
import { trials, packages, addons, steps, why, faqs, testimonials, inr, wa, CONTACT, COMPANY, AREAS } from "@/lib/data";

export function Hero() {
  const photo = hasPhoto("hero");
  return (
    <section className="hero" id="top">
      <div className={"container hero-grid" + (photo ? " with-photo" : "")}>
        <div>
          <p className="kicker">Nanny &amp; postnatal care · Bengaluru</p>
          <h1>Calm, trained hands for your newborn. Real rest for you.</h1>
          <p className="lead">Background-verified nannies for day and 24-hour newborn care, new-mom care and baby hydrotherapy, at home.</p>
          <div className="cta-row">
            <Link className="btn" href="/packages#trial">START A 4-DAY TRIAL</Link>
            <Link className="btn btn-ghost" href="/packages">SEE PACKAGES</Link>
          </div>
        </div>
        {photo && <div className="hero-photo"><Photo name="hero" alt="Nanny caring for a newborn at home" ratio="4 / 5" priority /></div>}
      </div>
      <div className="container facts">
        <div><b>4 days</b><span>risk-free trial</span></div>
        <div><b>100%</b><span>verified nannies</span></div>
        <div><b>Day &amp; 24-hr</b><span>care options</span></div>
        <div><b>From ₹3,499</b><span>to get started</span></div>
      </div>
    </section>
  );
}

export function Gallery() {
  const items = [
    ["care-baby", "A trained nanny settling a baby", "Newborn care"],
    ["care-mom", "Postnatal care for a new mother", "Mom care"],
    ["care-hydro", "Baby hydrotherapy session", "Baby hydrotherapy"],
  ].filter(([n]) => hasPhoto(n));
  if (!items.length) return null;
  return (
    <section className="section">
      <div className="container">
        <Head eyebrow="In the home" title="Care, up close" />
        <div className="gallery">
          {items.map(([n, alt, cap]) => (
            <figure key={n}><Photo name={n} alt={alt} ratio="4 / 5" sizes="(min-width:768px) 33vw, 100vw" /><figcaption>{cap}</figcaption></figure>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Head({ eyebrow, title, text }) {
  return (
    <header className="head">
      {eyebrow && <p className="kicker">{eyebrow}</p>}
      <h2>{title}</h2>
      {text && <p className="sub">{text}</p>}
    </header>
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
              <PlanButton plan={t.plan} className={"btn" + (t.popular ? " btn-light" : "")}>BOOK THIS TRIAL</PlanButton>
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
              <PlanButton plan={p.plan} className="btn btn-ghost">GET A QUOTE</PlanButton>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Addons() {
  return (
    <section className="section" id="addons">
      <div className="container">
        <Head eyebrow="Add-ons" title="Expert support, when you need it" text="Add to any trial or package." />
        <div className="rows">
          {addons.map((a) => (
            <article key={a.id} id={a.id} className="row">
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

export function How() {
  return (
    <section className="section tint" id="how">
      <div className="container">
        <Head eyebrow="How it works" title="Getting started takes a day" />
        <ol className="steps">
          {steps.map(([t, d], i) => (
            <li key={t}><span className="num">0{i + 1}</span><h3>{t}</h3><p className="muted">{d}</p></li>
          ))}
        </ol>
      </div>
    </section>
  );
}

export function Why() {
  return (
    <section className="section">
      <div className="container">
        <Head eyebrow="Why Little Heaven" title="What you can count on" />
        <div className="why">
          {why.map(([t, d]) => (
            <div key={t}><h3>{t}</h3><p className="muted">{d}</p></div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Testimonials() {
  const [q, c] = testimonials[0];
  return (
    <section className="section green">
      <div className="container narrow">
        <blockquote className="big"><p>“{q}”</p><cite>{c}</cite></blockquote>
      </div>
    </section>
  );
}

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
        <Head eyebrow="Book" title="Let's get you started" text="Share your details and we'll continue on WhatsApp." />
        <BookForm />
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
          <p>Trusted nanny, mom and baby care at home in Bengaluru.</p>
          <p className="faddr"><b>{COMPANY.legal}</b><br />{COMPANY.address}<br />GSTIN: {COMPANY.gst}</p>
        </div>
        <div className="flinks">
          <h4>Care</h4>
          <Link href="/packages#trial-day">Day nanny trial</Link>
          <Link href="/packages#trial-24">24-hr nanny trial</Link>
          <Link href="/packages#package-1">Child care</Link>
          <Link href="/packages#package-2">Child &amp; mom care</Link>
          <Link href="/packages#package-3">Baby hydrotherapy</Link>
        </div>
        <div className="flinks">
          <h4>Add-ons</h4>
          <Link href="/addons#nutrition">Nutrition consultation</Link>
          <Link href="/addons#consult">Paediatric &amp; gynae consults</Link>
          <h4>Company</h4>
          <Link href="/about">About us</Link>
          <Link href="/faq">FAQs</Link>
          <Link href="/contact">Contact</Link>
        </div>
        <div className="flinks">
          <h4>Contact</h4>
          <a href={`tel:${CONTACT.phone.replace(/\s/g, "")}`}>{CONTACT.phone}</a>
          <a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a>
          <a href={wa("Hi Little Heaven, I'd like to know more.")} target="_blank" rel="noopener">WhatsApp us</a>
          <h4>Legal</h4>
          <Link href="/privacy">Privacy policy</Link>
          <Link href="/terms">Terms of service</Link>
        </div>
      </div>
      <div className="container areas">
        <h4>Nanny services across Bengaluru</h4>
        <p>{AREAS.map((a) => `Nanny in ${a}`).join(" · ")}</p>
      </div>
      <p className="container fine">© 2026 {COMPANY.legal}. Our services do not replace emergency medical care.</p>
    </footer>
  );
}

export function PageHero({ title, em, text }) {
  return (
    <section className="page-hero">
      <div className="container">
        <h1>{title} {em}</h1>
        {text && <p className="lead">{text}</p>}
      </div>
    </section>
  );
}

export function CTA() {
  return (
    <section className="section">
      <div className="container cta-band">
        <h2>Ready to give it a try?</h2>
        <p>Start with a 4-day trial from ₹3,499, or talk to our care team first.</p>
        <div className="cta-row center-row">
          <Link className="btn" href="/packages#trial">START A TRIAL</Link>
          <Link className="btn btn-ghost light" href="/contact#book">TALK TO US</Link>
        </div>
      </div>
    </section>
  );
}

export function More({ href, children }) {
  return <p className="more"><Link className="btn btn-ghost" href={href}>{children}</Link></p>;
}

export function AboutStory() {
  return (
    <section className="section">
      <div className="container narrow prose">
        <h2>Our story</h2>
        <p>Little Heaven was started to give new parents what every family needs in the first months: calm, trained hands and a little rest. {/* TODO: replace with your founding story */}</p>
        <p>We provide verified, trained nannies for day and 24-hour care, postnatal care for mothers, and baby hydrotherapy, all at home, so mom and baby recover and grow comfortably.</p>
        <p className="muted">Replace this copy with your own story, founders and team photos.</p>
        <p>We serve families across {AREAS.join(", ")} and the rest of Bengaluru.</p>
      </div>
    </section>
  );
}

export function ContactInfo() {
  const rows = [
    ["WhatsApp", "Chat with our care team", wa("Hi Little Heaven, I'd like to know more.")],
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
