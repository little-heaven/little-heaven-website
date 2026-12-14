"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { wa, plans, addons, inr } from "@/lib/data";

export function PlanButton({ plan, className = "btn", children }) {
  return <Link href={`/contact?plan=${encodeURIComponent(plan)}#book`} className={className}>{children}</Link>;
}

export default function BookForm() {
  const [plan, setPlan] = useState(plans[0]);
  const [picked, setPicked] = useState({});

  useEffect(() => {
    const q = new URLSearchParams(window.location.search).get("plan");
    if (q && plans.includes(q)) setPlan(q);
  }, []);

  function submit(e) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const extra = addons.filter((a) => picked[a.id]).map((a) => `${a.title} (${inr(a.price)})`);
    const msg = `Hi Little Heaven! I'm ${f.get("name")} (${f.get("phone")}), ${f.get("city") || "city n/a"}.\nInterested in: ${plan}` +
      (extra.length ? `\nAdd-ons: ${extra.join(", ")}` : "");
    window.open(wa(msg), "_blank", "noopener");
  }

  return (
    <form className="form" onSubmit={submit}>
      <label>Your name<input name="name" required autoComplete="name" /></label>
      <label>Phone number<input name="phone" type="tel" required inputMode="tel" autoComplete="tel" /></label>
      <label>City<input name="city" autoComplete="address-level2" /></label>
      <label>Interested in
        <select value={plan} onChange={(e) => setPlan(e.target.value)}>
          {plans.map((p) => <option key={p}>{p}</option>)}
        </select>
      </label>
      {addons.map((a) => (
        <label key={a.id} className="chk">
          <input type="checkbox" checked={!!picked[a.id]}
            onChange={(e) => setPicked({ ...picked, [a.id]: e.target.checked })} />
          Add {a.title} ({inr(a.price)})
        </label>
      ))}
      <button className="btn" type="submit">SEND ON WHATSAPP</button>
    </form>
  );
}
