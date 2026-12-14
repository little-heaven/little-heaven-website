"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { wa, enquiryOptions, GENERAL, OPEN_CITY } from "@/lib/data";

// mode: "book" (fixed-price services) or "enquire" (needs a conversation)
export function PlanButton({ plan, mode = "enquire", className = "btn", children }) {
  return <Link href={`/contact?plan=${encodeURIComponent(plan)}&mode=${mode}#book`} className={className}>{children}</Link>;
}

const TIMES = ["Morning (8 am – 12 pm)", "Afternoon (12 – 4 pm)", "Evening (4 – 8 pm)", "Any time"];

export default function BookForm() {
  const [mode, setMode] = useState("enquire");
  const [cat, setCat] = useState("");
  const [service, setService] = useState("");
  const [city, setCity] = useState("Bengaluru");

  // Pre-select from /contact?plan=...&mode=...
  useEffect(() => {
    const sp = new URLSearchParams(window.location.search);
    const q = sp.get("plan"), m = sp.get("mode");
    if (m === "book" || m === "enquire") setMode(m);
    if (!q) return;
    const hit = enquiryOptions.find((c) => c.items.some((i) => i.value === q));
    if (hit) { setCat(hit.slug); setService(q); }
  }, []);

  const current = enquiryOptions.find((c) => c.slug === cat);
  const item = current?.items.find((i) => i.value === service);
  const outside = city.trim() && !/bengaluru|bangalore|blr/i.test(city);
  const booking = mode === "book";

  function pickCategory(slug) {
    setCat(slug);
    const c = enquiryOptions.find((x) => x.slug === slug);
    if (c && c.items.length === 1) { setService(c.items[0].value); setMode(c.items[0].action); } else setService("");
  }
  function pickService(v) {
    setService(v);
    const it = current?.items.find((i) => i.value === v);
    if (it) setMode(it.action);
  }

  function submit(e) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const what = item ? item.label : current ? `${current.title} (service to be confirmed)` : GENERAL;
    const lines = [
      `Hi Little Heaven! I'm ${f.get("name")} (${f.get("phone")}), ${f.get("city") || "city n/a"}.`,
      `${booking ? "I'd like to BOOK" : "I'd like to ENQUIRE about"}: ${current && item ? current.title + " – " : ""}${what}`,
    ];
    if (booking && f.get("start")) lines.push(`Preferred start date: ${f.get("start")}`);
    if (f.get("age")) lines.push(`Baby / child's age: ${f.get("age")}`);
    if (f.get("time")) lines.push(`Best time to call: ${f.get("time")}`);
    if (f.get("notes")) lines.push(`Notes: ${f.get("notes")}`);
    window.open(wa(lines.join("\n")), "_blank", "noopener");
  }

  return (
    <form className="form" onSubmit={submit}>
      <div className="seg" role="radiogroup" aria-label="What would you like to do?">
        <button type="button" role="radio" aria-checked={booking} className={booking ? "on" : ""} onClick={() => setMode("book")}>
          <b>Book a service</b><span>Fixed-price, ready to go</span>
        </button>
        <button type="button" role="radio" aria-checked={!booking} className={!booking ? "on" : ""} onClick={() => setMode("enquire")}>
          <b>Make an enquiry</b><span>Questions, quotes, details</span>
        </button>
      </div>

      <div className="form-row">
        <label>Your name<input name="name" required autoComplete="name" /></label>
        <label>Phone number<input name="phone" type="tel" required inputMode="tel" autoComplete="tel" /></label>
      </div>

      <label>City
        <input name="city" value={city} onChange={(e) => setCity(e.target.value)} autoComplete="address-level2" />
        <span className={"hint" + (outside ? " warn" : "")}>
          {outside
            ? `We're currently open in ${OPEN_CITY}. Send it anyway and we'll tell you when we reach ${city.trim()}.`
            : `All services are open in ${OPEN_CITY}.`}
        </span>
      </label>

      <div className="form-row">
        <label>{booking ? "What would you like to book?" : "What are you looking for?"}
          <select value={cat} onChange={(e) => pickCategory(e.target.value)}>
            <option value="">{GENERAL}</option>
            {enquiryOptions.map((c) => <option key={c.slug} value={c.slug}>{c.title}</option>)}
          </select>
        </label>
        <label>Service
          <select value={service} onChange={(e) => pickService(e.target.value)} disabled={!current}>
            <option value="">{current ? "Select a service" : "Choose an area first"}</option>
            {current?.items.map((i) => <option key={i.value} value={i.value}>{i.label}</option>)}
          </select>
        </label>
      </div>

      {booking && (
        <label>Preferred start date <span className="opt">(optional)</span>
          <input name="start" type="date" />
        </label>
      )}

      <div className="form-row">
        <label>Baby / child's age <span className="opt">(optional)</span>
          <input name="age" placeholder="e.g. 3 months, or expecting in March" />
        </label>
        <label>Best time to call <span className="opt">(optional)</span>
          <select name="time" defaultValue="">
            <option value="">No preference</option>
            {TIMES.map((t) => <option key={t}>{t}</option>)}
          </select>
        </label>
      </div>

      <label>{booking ? "Anything we should know for your booking?" : "Your questions"} <span className="opt">(optional)</span>
        <textarea name="notes" rows={3} placeholder={booking ? "Timings, languages, address area, special needs..." : "Pricing, availability, what's included, anything else..."} />
      </label>

      <button className="btn" type="submit">{booking ? "BOOK ON WHATSAPP" : "SEND ENQUIRY ON WHATSAPP"}</button>
      <p className="hint">{booking ? "We'll confirm availability, timing and payment details on WhatsApp." : "We'll reply on WhatsApp with details and pricing."}</p>
    </form>
  );
}
