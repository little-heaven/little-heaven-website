import JsonLd from "@/components/JsonLd";
import { pageMeta } from "@/lib/seo";
import { PageHero } from "@/components/Sections";
import { COMPANY, CONTACT } from "@/lib/data";

import { pageLd } from "@/lib/schema";

export const metadata = pageMeta("privacy");

export default function Page() {
  return (
    <>
      <JsonLd data={pageLd({ path: "/privacy", name: "Privacy Policy", description: "How Little Heaven collects, uses and protects your information." })} />
      <PageHero title="Privacy" em="policy" crumbs={[["Privacy policy", "/privacy"]]} />
      <section className="section"><div className="container narrow prose legal">
        <p className="muted">Last updated: December 2026</p>
        <h2>Who we are</h2>
        <p>{COMPANY.legal}, {COMPANY.address}. GSTIN {COMPANY.gst}. In this policy, &ldquo;we&rdquo; means Little Heaven. You can reach us at {CONTACT.email} or on WhatsApp at {CONTACT.phone}.</p>

        <h2>What we collect</h2>
        <ul>
          <li><b>When you send an enquiry or book:</b> your name, mobile number, city, the plan or service you are interested in, and anything you tell us about what you need.</li>
          <li><b>When you message us on WhatsApp or call:</b> your number and the content of the conversation.</li>
          <li><b>When you visit the site:</b> basic usage information such as pages viewed, device and browser type, and approximate location, collected through Google Analytics cookies.</li>
          <li><b>Our own visit log:</b> for each page you view we record the page, the website you came from (for example Google or an AI assistant), your approximate city, your device and browser type, and a random ID stored in your browser so we can count visits. We do not record your name, phone number or IP address in this log.</li>
        </ul>
        <p>We do not ask for payment card details on this website. Please do not send medical records through the enquiry form. If we need health details to plan a session, we ask for them directly and only what is needed.</p>

        <h2>How we use it</h2>
        <ul>
          <li>To reply to your enquiry, confirm bookings and arrange sessions.</li>
          <li>To match you with a suitable caregiver or expert and to keep you informed about your booking.</li>
          <li>To improve our website and services.</li>
          <li>To meet legal and tax obligations.</li>
        </ul>
        <p>We do not sell your personal information.</p>

        <h2>Who sees it</h2>
        <p>Enquiries are stored in our customer management system, which is hosted on cloud services (Vercel and MongoDB Atlas). Access is limited to our team. We share your details with the caregiver or expert assigned to your session only as far as needed to carry it out. Analytics are processed by Google. We may disclose information if the law requires it.</p>

        <h2>Cookies and analytics</h2>
        <p>We use Google Analytics to understand how the site is used. It sets cookies in your browser. Our own visit log uses a random ID kept in your browser&rsquo;s local storage instead of a cookie. You can block cookies or clear site data in your browser settings, and the site will still work.</p>

        <h2>How long we keep it</h2>
        <p>We keep enquiry and booking details for as long as needed to serve you and to meet legal and accounting requirements. You can ask us to delete your details at any time (see below).</p>

        <h2>Your choices</h2>
        <p>You can ask us to show you the personal information we hold about you, correct it, or delete it, and you can withdraw your consent to us contacting you. Write to {CONTACT.email} and we will respond within a reasonable time. We follow the rights set out in India&rsquo;s Digital Personal Data Protection Act, 2023, as they apply to us.</p>

        <h2>Children</h2>
        <p>Our services are for parents and families. This website is for adults, and we do not knowingly collect information directly from children.</p>

        <h2>Security</h2>
        <p>We use reasonable measures to protect your information, including encrypted connections and access controls. No system is perfectly secure, so please tell us at once if you think your information has been misused.</p>

        <h2>Changes</h2>
        <p>We may update this policy from time to time. The date at the top shows when it last changed.</p>

        <h2>Contact</h2>
        <p>Questions or complaints about your information: {CONTACT.email}.</p>
      </div></section>
    </>
  );
}
