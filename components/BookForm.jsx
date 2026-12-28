"use client";
import { firstTouch } from "@/components/VisitTracker";
import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { wa, GENERAL, OPEN_CITY, AREAS } from "@/lib/data";
import { AUDIENCES, SERVICES, getService, applyCatalogue } from "@/lib/audience";
import Icon from "./Icon";

// A button that opens the booking builder with a service already chosen.
export function PlanButton({ plan, mode = "enquire", className = "btn", children }) {
  return <Link href={`/book?plan=${encodeURIComponent(plan)}&mode=${mode}`} className={className}>{children}</Link>;
}

const TIMES = ["Morning (8 am – 12 pm)", "Afternoon (12 – 4 pm)", "Evening (4 – 8 pm)", "Any time"];
const GROUP_SUB = { baby: "Birth to 5 years", mom: "Recovery and wellbeing", "baby-and-mom": "Care for both of you" };
const open = (s) => s.status !== "soon";

// Book in three choices: care group, a package (its services come included), then extra add-ons.
// One checkout step: numbered header (with a Change link once done) and a body that shows while it is open.
// Defined at module level so React keeps the inputs inside it mounted (and focused) while you type.
function Step({ id, title, value, cur, order, onOpen, children }) {
  const i = order.indexOf(id);
  const isDone = i < order.indexOf(cur);
  return (
    <section className={"co-step" + (cur === id ? " open" : "") + (isDone ? " done" : "")}>
      <header>
        <span className="co-n">{isDone ? <Icon name="check" size={14} stroke={3} /> : i + 1}</span>
        <h3>{title}</h3>
        {isDone && value && <p className="co-val">{value}</p>}
        {isDone && <button type="button" className="co-chg" onClick={() => onOpen(id)}>Change</button>}
      </header>
      <div className="co-body" hidden={cur !== id}>{children}</div>
    </section>
  );
}

// ---- field checks ----
const cleanPhone = (v) => { let d = v.replace(/\D/g, ""); if (d.length === 12 && d.startsWith("91")) d = d.slice(2); if (d.length === 11 && d.startsWith("0")) d = d.slice(1); return d; };
const today = () => { const d = new Date(); d.setMinutes(d.getMinutes() - d.getTimezoneOffset()); return d.toISOString().slice(0, 10); };
function check(v) {
  const e = {};
  const n = v.name.trim();
  if (!n) e.name = "Enter your name.";
  else if (n.length < 2 || !/^[\p{L}][\p{L} .'-]*$/u.test(n)) e.name = "Use letters only, for example Priya Sharma.";
  const ph = v.phone.trim();
  if (!ph) e.phone = "Enter your phone number.";
  else if (!/^[6-9]\d{9}$/.test(cleanPhone(ph))) e.phone = "Enter a valid 10-digit mobile number.";
  if (!v.city.trim()) e.city = "Enter your city.";
  else if (/bengaluru|bangalore|blr/i.test(v.city)) {
    if (!v.area) e.area = "Choose your area.";
    else if (v.area === "other" && v.areaOther.trim().length < 3) e.area = "Type your area or locality.";
  }
  if (v.start && v.start < today()) e.start = "Choose today or a later date.";
  if (v.custom && v.need.trim().length < 8) e.need = "Tell us a little more, at least a short sentence.";
  return e;
}

export default function BookForm({ catalogue }) {
  applyCatalogue(catalogue);
  const [sending, setSending] = useState(false);
  const [group, setGroup] = useState("");
  const [pkg, setPkg] = useState(""); // package slug, "custom", or "none" (individual services only)
  const [addons, setAddons] = useState([]);
  const [city, setCity] = useState("Bengaluru");
  const [need, setNeed] = useState("");
  const [area, setArea] = useState("");
  const [areaOther, setAreaOther] = useState("");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [start, setStart] = useState("");
  const [touched, setTouched] = useState({});
  const [cur, setCur] = useState("group"); // the open step: group, pkg, extras, details
  const formRef = useRef(null);

  const packages = useMemo(() => SERVICES.filter((s) => s.kind === "package" && open(s) && s.audiences.includes(group)), [group]);
  const chosen = pkg && pkg !== "none" && pkg !== "custom" ? getService(pkg) : null;
  const custom = pkg === "custom";

  // Extras: this care group's add-ons and consultations, minus whatever the chosen package already includes.
  const covered = useMemo(() => new Set(chosen?.coversAddons || []), [chosen]);
  const extras = useMemo(
    () => SERVICES.filter((s) => (s.kind === "service" || s.kind === "expert") && open(s) && s.audiences.includes(group) && !covered.has(s.slug)),
    [group, covered]
  );
  const hasExtras = !custom && extras.length > 0;
  const steps = ["group", ...(group ? ["pkg"] : []), ...(group && pkg && hasExtras ? ["extras"] : []), "details"];

  // Pre-select from /book?plan=<service title>&mode=custom
  useEffect(() => {
    const sp = new URLSearchParams(window.location.search);
    const q = sp.get("plan");
    const s = q && SERVICES.find((x) => x.title === q);
    if (!s) return;
    setGroup(s.audiences[0]);
    setCur("pkg");
    if (sp.get("mode") === "custom") { setPkg("custom"); setNeed(`A custom plan based on ${s.title}: `); }
    else if (s.kind === "package") setPkg(s.slug);
    else { setPkg("none"); setAddons([s.slug]); }
  }, []);

  useEffect(() => { setAddons((a) => a.filter((x) => !covered.has(x))); }, [covered]);
  const pickGroup = (g) => { if (g !== group) { setGroup(g); setPkg(""); setAddons([]); } setCur("pkg"); };
  const toggle = (slug) => setAddons((a) => (a.includes(slug) ? a.filter((x) => x !== slug) : [...a, slug]));
  const chosenAddons = addons.map(getService).filter(Boolean);
  const groupTitle = AUDIENCES.find((a) => a.slug === group)?.title;
  const outside = city.trim() && !/bengaluru|bangalore|blr/i.test(city);
  const errors = check({ name, phone, city, area, areaOther, start, need, custom });
  const detailsReady = !errors.name && !errors.phone && !errors.city && !errors.area && !errors.start;
  const pkgReady = pkg && !(custom && errors.need);
  const touch = (k) => setTouched((s) => ({ ...s, [k]: true }));
  const err = (k) => (touched[k] && errors[k]) || "";
  const bad = (k) => (err(k) ? { "aria-invalid": true, "aria-describedby": `err-${k}` } : {});
  const errMsg = (k) => (err(k) ? <span className="err" id={`err-${k}`} role="alert">{err(k)}</span> : null);
  const pkgLabel = custom ? "Custom plan" : chosen?.title || (pkg === "none" ? "No package" : "");

  const sp = { cur, order: steps, onOpen: setCur };
  const afterPkg = () => setCur(hasExtras ? "extras" : "details");
  const goDetails = () => { setCur("details"); setTimeout(() => formRef.current?.scrollIntoView({ block: "start", behavior: "smooth" }), 0); };
  const place = () => detailsReady && formRef.current?.requestSubmit();

  async function submit(e) {
    e.preventDefault();
    if (sending) return;
    if (!detailsReady) { setTouched({ name: true, phone: true, city: true, area: true, start: true, need: true }); return; }
    const f = new FormData(e.currentTarget);
    const areaText = area === "other" ? areaOther.trim() : area;
    const lines = [`Hi Little Heaven! I'm ${f.get("name")} (+91 ${cleanPhone(String(f.get("phone")))}), ${areaText ? areaText + ", " : ""}${f.get("city") || "city n/a"}.`];
    if (!group) lines.push(`I'd like to ENQUIRE about: ${GENERAL}`);
    else {
      lines.push(`I'd like to ENQUIRE about: ${groupTitle}`);
      if (custom) lines.push("Package: CUSTOM PLAN");
      else if (chosen) {
        lines.push(`Package: ${chosen.title}${chosen.duration ? ` (${chosen.duration})` : ""}`);
        lines.push(`Included in the package: ${chosen.included.map((x) => x.replace(/[.\s]+$/, "")).join("; ")}`);
      } else if (pkg === "none") lines.push("Package: none, individual services only");
      if (chosenAddons.length) lines.push(`Add-ons: ${chosenAddons.map((s) => s.title).join(", ")}`);
    }
    if (custom && need.trim()) lines.push(`What I need: ${need.trim()}`);
    if (f.get("start")) lines.push(`Preferred start date: ${f.get("start")}`);
    if (f.get("age")) lines.push(`Baby / child's age: ${f.get("age")}`);
    if (f.get("notes")) lines.push(`Notes: ${f.get("notes")}`);
    // Save the lead in the CRM first, then hand the visitor to WhatsApp. A CRM hiccup never blocks the WhatsApp step.
    const target = wa(lines.join("\n"));
    const crm = process.env.NEXT_PUBLIC_CRM_URL;
    if (crm) {
      setSending(true);
      const ctrl = new AbortController();
      const timer = setTimeout(() => ctrl.abort(), 5000);
      try {
        await fetch(`${crm.replace(/\/$/, "")}/api/capture`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          signal: ctrl.signal,
          body: JSON.stringify({
            name: f.get("name"), phone: f.get("phone"), city: f.get("city"), area: areaText, website: f.get("website") || "",
            plan: pkgLabel || (group ? groupTitle : GENERAL), mode: custom ? "Custom plan" : group ? groupTitle : "",
            need: [custom && need.trim() ? need.trim() : "", chosenAddons.length ? `Add-ons: ${chosenAddons.map((s) => s.title).join(", ")}` : "", f.get("notes") || ""].filter(Boolean).join(" | "),
            startDate: f.get("start") || "", source: "Website /book", visit: firstTouch(),
          }),
        });
      } catch { /* continue to WhatsApp */ }
      clearTimeout(timer);
    }
    window.location.href = target;
  }

  return (
    <form className="co" onSubmit={submit} ref={formRef} noValidate>
      <div className="co-main">
        <Step {...sp} id="group" title="Who is the care for?" value={groupTitle}>
          <div className="co-tabs" role="radiogroup" aria-label="Care group">
            {AUDIENCES.map((a) => (
              <button key={a.slug} type="button" role="radio" aria-checked={group === a.slug} className={group === a.slug ? "on" : ""} onClick={() => pickGroup(a.slug)}>
                {a.title}<small>{GROUP_SUB[a.slug]}</small>
              </button>
            ))}
          </div>
        </Step>

        {group && (
          <Step {...sp} id="pkg" title="Choose a care package" value={pkgLabel}>
            <div className="co-list" role="radiogroup" aria-label="Care package">
              {packages.map((p) => (
                <button key={p.slug} type="button" role="radio" aria-checked={pkg === p.slug} className={pkg === p.slug ? "on" : ""} onClick={() => setPkg(p.slug)}>
                  <span className="co-dot" aria-hidden="true" />
                  <span className="co-opt">
                    <b>{p.title}{p.duration && <em>{p.duration}</em>}</b>
                    <small>{p.short}</small>
                    {pkg === p.slug && <ul>{p.included.map((x) => <li key={x}><Icon name="check" size={13} stroke={3} />{x}</li>)}</ul>}
                  </span>
                </button>
              ))}
              <button type="button" role="radio" aria-checked={pkg === "none"} className={pkg === "none" ? "on" : ""} onClick={() => setPkg("none")}>
                <span className="co-dot" aria-hidden="true" />
                <span className="co-opt"><b>No package</b><small>Pick individual services only.</small></span>
              </button>
              <button type="button" role="radio" aria-checked={custom} className={custom ? "on" : ""} onClick={() => setPkg("custom")}>
                <span className="co-dot" aria-hidden="true" />
                <span className="co-opt"><b>Custom plan</b><small>Something different, such as overnight care. Tell us what you need.</small></span>
              </button>
            </div>
            {custom && (
              <label className="co-need">What do you need?
                <textarea value={need} onChange={(e) => setNeed(e.target.value)} onBlur={() => touch("need")} rows={3} maxLength={500} placeholder="For example: night care for 2 weeks, plus massage twice a week" {...bad("need")} />
                {errMsg("need")}
              </label>
            )}
            <button type="button" className="btn btn-primary co-next" disabled={!pkgReady} onClick={afterPkg}>CONTINUE</button>
          </Step>
        )}

        {group && pkg && hasExtras && (
          <Step {...sp} id="extras" title={chosen ? "Add extras (optional)" : "Choose your services"} value={chosenAddons.length ? `${chosenAddons.length} added` : "None"}>
            <div className="co-checks">
              {extras.map((s) => (
                <label key={s.slug} className={addons.includes(s.slug) ? "on" : ""}>
                  <input type="checkbox" checked={addons.includes(s.slug)} onChange={() => toggle(s.slug)} />
                  <span className="co-box" aria-hidden="true"><Icon name="check" size={12} stroke={3} /></span>
                  <span>{s.title}<small>{s.booking}</small></span>
                </label>
              ))}
            </div>
            <button type="button" className="btn btn-primary co-next" onClick={goDetails}>CONTINUE</button>
          </Step>
        )}

        <Step {...sp} id="details" title="Your details">
          <div className="form-row">
            <label>Your name<input name="name" required autoComplete="name" maxLength={60} value={name} onChange={(e) => setName(e.target.value)} onBlur={() => touch("name")} {...bad("name")} />{errMsg("name")}</label>
            <label>Phone number<input name="phone" type="tel" required inputMode="tel" autoComplete="tel" maxLength={16} placeholder="98765 43210" value={phone} onChange={(e) => setPhone(e.target.value.replace(/[^\d+\s-]/g, ""))} onBlur={() => touch("phone")} {...bad("phone")} />{errMsg("phone")}</label>
          </div>
          <label>City
            <input name="city" value={city} maxLength={40} onChange={(e) => setCity(e.target.value)} onBlur={() => touch("city")} autoComplete="address-level2" {...bad("city")} />
            {errMsg("city")}
            <span className={"hint" + (outside ? " warn" : "")}>{outside ? `We're currently open in ${OPEN_CITY}. Send it anyway and we'll tell you when we reach ${city.trim()}.` : `All services are open in ${OPEN_CITY}.`}</span>
          </label>
          {!outside && (
            <label>Your area in Bengaluru
              <select name="area" value={area} onChange={(e) => setArea(e.target.value)} onBlur={() => touch("area")} {...bad("area")}>
                <option value="">Choose your area</option>
                {AREAS.map((n) => <option key={n} value={n}>{n}</option>)}
                <option value="other">Other (not listed)</option>
              </select>
              {area === "other" && <input name="areaOther" value={areaOther} maxLength={60} placeholder="Type your area or locality" onChange={(e) => setAreaOther(e.target.value)} onBlur={() => touch("area")} style={{ marginTop: ".5rem" }} />}
              {errMsg("area")}
            </label>
          )}
          <details className="co-more">
            <summary>More details <span className="opt">(optional)</span></summary>
            <div className="form-row">
              <label>Preferred start date<input name="start" type="date" min={today()} value={start} onChange={(e) => setStart(e.target.value)} onBlur={() => touch("start")} {...bad("start")} />{errMsg("start")}</label>
              <label>Baby / child's age<input name="age" maxLength={40} placeholder="e.g. 3 months" /></label>
            </div>
            <input name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" style={{ position: "absolute", left: "-9999px", width: 1, height: 1, opacity: 0 }} />
            <label>Anything we should know?<textarea name="notes" rows={3} maxLength={500} placeholder="Timings, languages, area, special needs..." /></label>
          </details>
          <button className="btn btn-primary co-next" type="submit" disabled={!detailsReady || sending}>{sending ? "SENDING..." : "SEND ON WHATSAPP"}</button>
          {!detailsReady && <p className="hint">Add your name and phone number to send.</p>}
        </Step>
      </div>

      {/* Order-summary style panel */}
      <aside className="co-sum" aria-live="polite">
        <h3>Your plan</h3>
        {!group ? <p className="co-empty">Choose a care group to start. Or send your details and we will help you pick.</p> : (
          <ul className="co-lines">
            <li><small>Care group</small><b>{groupTitle}</b></li>
            {pkgLabel && (
              <li>
                <small>{custom ? "Plan" : "Package"}</small><b>{pkgLabel}</b>
                {chosen && <span>{chosen.duration} · {chosen.included.length} services included</span>}
                {custom && need.trim() && <span>{need.trim()}</span>}
              </li>
            )}
            {chosenAddons.map((s) => (
              <li key={s.slug} className="add"><small>Add-on</small><b>{s.title}</b><button type="button" aria-label={`Remove ${s.title}`} onClick={() => toggle(s.slug)}>Remove</button></li>
            ))}
          </ul>
        )}
        <button type="button" className="btn btn-primary" onClick={place} disabled={!detailsReady}>SEND ON WHATSAPP</button>
        {!detailsReady && <p className="co-lock">{cur === "details" ? "Add your name and phone number to send." : <>Add your details to send. <button type="button" onClick={goDetails}>Add details</button></>}</p>}
        <div className="co-next-up">
          <p>What happens next</p>
          <ol>
            <li>You send your plan on WhatsApp</li>
            <li>We reply with availability and pricing</li>
            <li>You confirm, and we match your caregiver</li>
          </ol>
        </div>
      </aside>
    </form>
  );
}
