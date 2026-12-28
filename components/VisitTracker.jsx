"use client";
import { useEffect } from "react";
import { usePathname } from "next/navigation";

// Counts page views for the Little Heaven CRM (Traffic tab). No cookies are set: a random id is kept in the
// browser's local storage. No IP address or name is sent. To keep your own visits out, open any page once with ?notrack=1.
const CRM = (process.env.NEXT_PUBLIC_CRM_URL || "").replace(/\/$/, "");
const rid = () => (crypto.randomUUID ? crypto.randomUUID() : String(Math.random()).slice(2) + Date.now());

export default function VisitTracker() {
  const pathname = usePathname();
  useEffect(() => {
    if (!CRM) return;
    try {
      const qs = new URLSearchParams(window.location.search);
      if (qs.get("notrack") === "1") localStorage.setItem("lh_notrack", "1");
      if (qs.get("notrack") === "0") localStorage.removeItem("lh_notrack");
      if (localStorage.getItem("lh_notrack") === "1" || navigator.webdriver) return;

      let vid = localStorage.getItem("lh_vid");
      const returning = !!vid;
      if (!vid) { vid = rid(); localStorage.setItem("lh_vid", vid); }

      // A visit (session) ends after 30 minutes with no page views.
      const now = Date.now();
      let sess = null;
      try { sess = JSON.parse(localStorage.getItem("lh_sess") || "null"); } catch {}
      const fresh = !sess || now - sess.last > 30 * 60 * 1000;
      if (fresh) sess = { id: rid(), last: now };
      sess.last = now;
      localStorage.setItem("lh_sess", JSON.stringify(sess));

      const external = document.referrer && !new URL(document.referrer).hostname.replace(/^www\./, "").endsWith("littleheaven.in") ? document.referrer : "";
      const origin = fresh ? { referrer: external, utmSource: qs.get("utm_source") || "", utmMedium: qs.get("utm_medium") || "", utmCampaign: qs.get("utm_campaign") || "" } : null;
      if (fresh) localStorage.setItem("lh_first", JSON.stringify({ ...origin, landing: pathname, vid, at: now }));

      navigator.sendBeacon?.(`${CRM}/api/track`, new Blob([JSON.stringify({
        path: pathname, title: document.title, vid, sid: sess.id, landing: fresh, returning, lang: navigator.language,
        ...(origin || {}),
      })], { type: "text/plain" })) || fetch(`${CRM}/api/track`, { method: "POST", body: JSON.stringify({ path: pathname, vid, sid: sess.id, landing: fresh, returning }), keepalive: true }).catch(() => {});
    } catch {}
  }, [pathname]);
  return null;
}

// The first page and source of this visit, attached to a lead when someone sends the booking form.
export function firstTouch() {
  try {
    const f = JSON.parse(localStorage.getItem("lh_first") || "null");
    return f ? { referrer: f.referrer || "", utmSource: f.utmSource || "", utmMedium: f.utmMedium || "", utmCampaign: f.utmCampaign || "", landing: f.landing || "", vid: f.vid || "", page: window.location.pathname } : undefined;
  } catch { return undefined; }
}
