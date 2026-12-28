import JsonLd from "@/components/JsonLd";
import { pageMeta } from "@/lib/seo";
import { PageHero } from "@/components/Sections";
import { COMPANY, CONTACT } from "@/lib/data";

import { pageLd } from "@/lib/schema";

export const metadata = pageMeta("terms");

export default function Page() {
  return (
    <>
      <JsonLd data={pageLd({ path: "/terms", name: "Terms of Service", description: "Terms for using the Little Heaven website and booking our services." })} />
      <PageHero title="Terms" em="of service" crumbs={[["Terms of service", "/terms"]]} />
      <section className="section"><div className="container narrow prose legal">
        <p className="muted">Last updated: December 2026</p>
        <h2>About these terms</h2>
        <p>These terms cover your use of this website and the services you book through it. The services are provided by {COMPANY.legal}, {COMPANY.address} (GSTIN {COMPANY.gst}). By using the site or booking a service, you agree to them.</p>

        <h2>What we do</h2>
        <p>Little Heaven arranges home-based care and support for babies, mothers and families in Bengaluru, such as caregiver hours, baby and mother massage, feeding support and consultations with independent experts. Service availability depends on your location and the date you need.</p>

        <h2>Not medical care</h2>
        <p>Our caregivers and practitioners are not a replacement for your doctor. They do not diagnose conditions, prescribe or give medicines, or provide emergency care. For anything clinical, or if you are worried about your health or your baby&rsquo;s, speak to your doctor. In an emergency, call 112. Content on this website, including the Journal, is general information and is not medical advice.</p>

        <h2>Booking</h2>
        <ul>
          <li>An enquiry through the website or WhatsApp is a request, not a confirmed booking. A booking is confirmed when we confirm the date, time, service and price with you.</li>
          <li>Prices on the website are those shown at the time of publication. We confirm the final price with you before your booking starts.</li>
          <li>Please give us accurate details, including your address, your baby&rsquo;s age, your delivery type and any health information relevant to the session, so we can plan safely.</li>
          <li>We may decline or stop a session if we think it is unsafe, for example if your baby or you are unwell, or if the home is not suitable.</li>
        </ul>

        <h2>Changes and cancellations</h2>
        <p>If you need to reschedule or cancel, please tell us as early as you can on WhatsApp. Cancellation and rescheduling terms, and any refund, are confirmed with you when you book.</p>

        <h2>Your responsibilities</h2>
        <ul>
          <li>Be present, or arrange a responsible adult to be present, during sessions at your home.</li>
          <li>Provide a safe, reasonably clean environment and basic facilities such as water and a place to wash.</li>
          <li>Treat our team with respect. We may end a session if anyone&rsquo;s safety or dignity is at risk.</li>
        </ul>

        <h2>Our responsibility</h2>
        <p>We take care in choosing and preparing our team, and we aim to deliver each service as described. To the extent allowed by law, we are not liable for indirect or consequential loss, or for outcomes that depend on medical factors outside our control. Nothing in these terms limits any right you have under law that cannot be limited.</p>

        <h2>Website use and content</h2>
        <p>The text, images and design on this website belong to Little Heaven or are used with permission. Please do not copy them for commercial use without our written consent. We try to keep information accurate, but it may change without notice.</p>

        <h2>Privacy</h2>
        <p>How we handle your information is explained in our <a href="/privacy">Privacy policy</a>.</p>

        <h2>Governing law</h2>
        <p>These terms are governed by the laws of India. Disputes are subject to the courts at Bengaluru, Karnataka.</p>

        <h2>Contact</h2>
        <p>Questions about these terms: {CONTACT.email} or WhatsApp {CONTACT.phone}.</p>
      </div></section>
    </>
  );
}
