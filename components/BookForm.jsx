"use client";
import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { wa, GENERAL, OPEN_CITY } from "@/lib/data";
import { AUDIENCES, SERVICES, getService } from "@/lib/audience";
import ServiceArt from "./ServiceArt";
import Icon from "./Icon";

// A button that opens the booking builder with a service already chosen.
export function PlanButton({ plan, mode = "enquire", className = "btn", children }) {
  return <Link href={`/contact?plan=${encodeURIComponent(plan)}&mode=${mode}#book`} className={className}>{children}</Link>;
}

const TIMES = ["Morning (8 am – 12 pm)", "Afternoon (12 – 4 pm)", "Evening (4 – 8 pm)", "Any time"];
const GROUP_SUB = { baby: "Birth to 5 years", mom: "Recovery and wellbeing", "baby-and-mom": "Care for both of you" };
const open = (s) => s.status !== "soon";

// Book in three choices: care group, a package (its services come included), then extra add-ons.
export default function BookForm() {
  const [group, setGroup] = useState("");
  const [pkg, setPkg] = useState(""); // package slug, or "none" for individual services only
  const [addons, setAddons] = useState([]);
  const [others, setOthers] = useState(false);
  const [city, setCity] = useState("Bengaluru");

  const packages = useMemo(() => SERVICES.filter((s) => s.kind === "package" && open(s) && s.audiences.includes(group)), [group]);
  const chosen = pkg && pkg !== "none" ? getService(pkg) : null;

  // Add-ons: the services and expert consultations of this care group; other groups on request.
  // Add-ons already inside the chosen package are left out, so only real extras are offered.
  const covered = useMemo(() => new Set(chosen?.coversAddons || []), [chosen]);
  const addonList = useMemo(() => {
    const pool = SERVICES.filter((s) => (s.kind === "service" || s.kind === "expert") && open(s) && !covered.has(s.slug));
    return { own: pool.filter((s) => s.audiences.includes(group)), rest: pool.filter((s) => !s.audiences.includes(group)) };
  }, [group, covered]);

  // Pre-select from /contact?plan=<service title>
  useEffect(() => {
    const q = new URLSearchParams(window.location.search).get("plan");
    const s = q && SERVICES.find((x) => x.title === q);
    if (!s) return;
    const g = s.audiences[0];
    setGroup(g);
    if (s.kind === "package") setPkg(s.slug);
    else { setPkg("none"); setAddons([s.slug]); }
  }, []);

  useEffect(() => { setAddons((a) => a.filter((x) => !covered.has(x))); }, [covered]);
  const pickGroup = (g) => { setGroup(g); setPkg(""); setAddons([]); setOthers(false); };
  const toggle = (slug) => setAddons((a) => (a.includes(slug) ? a.filter((x) => x !== slug) : [...a, slug]));
  const chosenAddons = addons.map(getService).filter(Boolean);
  const groupTitle = AUDIENCES.find((a) => a.slug === group)?.title;
  const outside = city.trim() && !/bengaluru|bangalore|blr/i.test(city);
  const ready = group && pkg && (chosen || chosenAddons.length);

  function submit(e) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const lines = [`Hi Little Heaven! I'm ${f.get("name")} (${f.get("phone")}), ${f.get("city") || "city n/a"}.`];
    if (!group) lines.push(`I'd like to ENQUIRE about: ${GENERAL}`);
    else {
      lines.push(`I'd like to ENQUIRE about: ${groupTitle}`);
      if (chosen) {
        lines.push(`Package: ${chosen.title}${chosen.duration ? ` (${chosen.duration})` : ""}`);
        lines.push(`Included in the package: ${chosen.included.map((x) => x.replace(/[.\s]+$/, "")).join("; ")}`);
      } else lines.push("Package: none, individual services only");
      if (chosenAddons.length) lines.push(`Add-ons: ${chosenAddons.map((s) => s.title).join(", ")}`);
    }
    if (f.get("start")) lines.push(`Preferred start date: ${f.get("start")}`);
    if (f.get("age")) lines.push(`Baby / child's age: ${f.get("age")}`);
    if (f.get("time")) lines.push(`Best time to call: ${f.get("time")}`);
    if (f.get("notes")) lines.push(`Notes: ${f.get("notes")}`);
    window.open(wa(lines.join("\n")), "_blank", "noopener");
  }

  return (
    <form className="bk" onSubmit={submit}>
      <div className="bk-main">
        {/* 1. Care group */}
        <fieldset className="bk-step">
          <legend><span>1</span>Who is the care for?</legend>
          <div className="bk-groups" role="radiogroup" aria-label="Care group">
            {AUDIENCES.map((a) => (
              <button key={a.slug} type="button" role="radio" aria-checked={group === a.slug} className={"bk-group" + (group === a.slug ? " on" : "")} onClick={() => pickGroup(a.slug)}>
                <b>{a.title}</b><small>{GROUP_SUB[a.slug]}</small>
              </button>
            ))}
          </div>
        </fieldset>

        {/* 2. Package */}
        {group && (
          <fieldset className="bk-step">
            <legend><span>2</span>Choose a care package</legend>
            <div className="bk-pkgs" role="radiogroup" aria-label="Care package">
              {packages.map((p) => (
                <button key={p.slug} type="button" role="radio" aria-checked={pkg === p.slug} className={"bk-pkg" + (pkg === p.slug ? " on" : "")} onClick={() => setPkg(p.slug)}>
                  <span className="bk-pt"><b>{p.title}</b>{p.duration && <em>{p.duration}</em>}</span>
                  <small>{p.short}</small>
                  <span className="bk-count">{p.included.length} services included</span>
                  {pkg === p.slug && (
                    <ul className="bk-inc">{p.included.map((x) => <li key={x}><span className="mk yes"><Icon name="check" size={12} stroke={3} /></span>{x}</li>)}</ul>
                  )}
                </button>
              ))}
              <button type="button" role="radio" aria-checked={pkg === "none"} className={"bk-pkg none" + (pkg === "none" ? " on" : "")} onClick={() => setPkg("none")}>
                <span className="bk-pt"><b>No package</b></span>
                <small>Pick individual services and consultations only.</small>
              </button>
            </div>
          </fieldset>
        )}

        {/* 3. Add-ons */}
        {group && pkg && (
          <fieldset className="bk-step">
            <legend><span>3</span>{chosen ? "Add extras (optional)" : "Choose your services"}</legend>
            <p className="hint" style={{ marginTop: 0 }}>{chosen ? "Add-ons are extra, on top of everything already in your package." : "Select every service or consultation you would like."}</p>
            <AddonGrid title={`Services & consultations for ${groupTitle}`} items={addonList.own} picked={addons} onToggle={toggle} />
            {addonList.rest.length > 0 && (
              <>
                <button type="button" className="bk-more" onClick={() => setOthers(!others)} aria-expanded={others}>{others ? "Hide" : "Show"} add-ons from other care groups</button>
                {others && <AddonGrid title="From other care groups" items={addonList.rest} picked={addons} onToggle={toggle} />}
              </>
            )}
          </fieldset>
        )}

        {/* 4. Details */}
        <fieldset className="bk-step">
          <legend><span>{group ? 4 : 2}</span>Your details</legend>
          <div className="form-row">
            <label>Your name<input name="name" required autoComplete="name" /></label>
            <label>Phone number<input name="phone" type="tel" required inputMode="tel" autoComplete="tel" /></label>
          </div>
          <label>City
            <input name="city" value={city} onChange={(e) => setCity(e.target.value)} autoComplete="address-level2" />
            <span className={"hint" + (outside ? " warn" : "")}>{outside ? `We're currently open in ${OPEN_CITY}. Send it anyway and we'll tell you when we reach ${city.trim()}.` : `All services are open in ${OPEN_CITY}.`}</span>
          </label>
          <div className="form-row">
            <label>Preferred start date <span className="opt">(optional)</span><input name="start" type="date" /></label>
            <label>Baby / child's age <span className="opt">(optional)</span><input name="age" placeholder="e.g. 3 months, or expecting in March" /></label>
          </div>
          <label>Best time to call <span className="opt">(optional)</span>
            <select name="time" defaultValue=""><option value="">No preference</option>{TIMES.map((t) => <option key={t}>{t}</option>)}</select>
          </label>
          <label>Anything we should know? <span className="opt">(optional)</span>
            <textarea name="notes" rows={3} placeholder="Timings, languages, address area, special needs, questions..." />
          </label>
        </fieldset>
      </div>

      {/* Summary */}
      <aside className="bk-sum" aria-live="polite">
        <h3>Your plan</h3>
        {!group ? <p className="muted">Choose a care group to start. Or just send your details and we'll help you pick.</p> : (
          <>
            <p className="bk-sg">{groupTitle}</p>
            {chosen ? (
              <div className="bk-sb">
                <b>{chosen.title}</b>{chosen.duration && <em>{chosen.duration}</em>}
                <ul>{chosen.included.map((x) => <li key={x}><Icon name="check" size={14} stroke={3} />{x}</li>)}</ul>
              </div>
            ) : pkg === "none" ? <p className="muted">No package. Individual services only.</p> : <p className="muted">Choose a package, or no package.</p>}
            {chosenAddons.length > 0 && (
              <div className="bk-sb add">
                <b>Add-ons ({chosenAddons.length})</b>
                <ul>{chosenAddons.map((s) => <li key={s.slug}><Icon name="plus" size={14} stroke={3} />{s.title}<button type="button" aria-label={`Remove ${s.title}`} onClick={() => toggle(s.slug)}>×</button></li>)}</ul>
              </div>
            )}
          </>
        )}
        <p className="bk-price">Pricing is shared on WhatsApp, matched to your plan.</p>
        <button className="btn" type="submit">{ready || !group ? "SEND ON WHATSAPP" : "SEND ON WHATSAPP"}</button>
        <p className="hint">We'll reply on WhatsApp with availability, timing and pricing.</p>
      </aside>
    </form>
  );
}

function AddonGrid({ title, items, picked, onToggle }) {
  const kinds = [["service", "Individual services"], ["expert", "Expert consultations"]];
  return (
    <div className="bk-addons">
      <p className="bk-ah">{title}</p>
      {kinds.map(([k, label]) => {
        const list = items.filter((s) => s.kind === k);
        if (!list.length) return null;
        return (
          <div key={k}>
            <p className="bk-ak">{label}</p>
            <div className="bk-ag">
              {list.map((s) => {
                const on = picked.includes(s.slug);
                return (
                  <button key={s.slug} type="button" aria-pressed={on} className={"bk-add" + (on ? " on" : "")} onClick={() => onToggle(s.slug)}>
                    <span className="bk-ai"><ServiceArt slug={s.slug} size="sm" /></span>
                    <span className="bk-at"><b>{s.title}</b><small>{s.booking}</small></span>
                    <span className="bk-tick">{on ? <Icon name="check" size={14} stroke={3} /> : <Icon name="plus" size={14} stroke={3} />}</span>
                  </button>
                );
              })}
            </div>
          </div>
        );
      })}
    </div>
  );
}
