import { Quicksand, Fraunces } from "next/font/google";
import "./globals.css";
import Nav from "@/components/Nav";
import WhatsAppFloat from "@/components/WhatsAppFloat";
import { Footer } from "@/components/Sections";
import { SITE_URL, COMPANY, CONTACT, AREAS } from "@/lib/data";

const quicksand = Quicksand({ subsets: ["latin"], weight: ["400", "500", "600", "700"], variable: "--font-quicksand", display: "swap" });
const fraunces = Fraunces({ subsets: ["latin"], weight: ["400", "500", "600"], style: ["normal", "italic"], variable: "--font-fraunces", display: "swap" });

export const metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: "Nanny Services in Bengaluru – Newborn & Mom Care at Home | Little Heaven", template: "%s | Little Heaven Bengaluru" },
  description: "Verified, trained nannies in Bengaluru for day and 24-hour newborn care, postnatal mom care and baby hydrotherapy at home. 4-day trial from ₹3,499.",
  keywords: ["nanny services in Bengaluru", "baby care at home Bangalore", "24 hour nanny Bangalore", "newborn nanny Bengaluru", "postnatal care Bangalore", "baby hydrotherapy Bangalore", "maternity nanny Bengaluru"],
  alternates: { canonical: "/" },
  openGraph: { type: "website", locale: "en_IN", siteName: "Little Heaven", title: "Nanny Services in Bengaluru | Little Heaven", description: "Trained nannies for newborn, mom and baby care at home in Bengaluru. 4-day trial from ₹3,499." },
  other: { "geo.region": "IN-KA", "geo.placename": "Bengaluru" },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "ChildCare",
  name: "Little Heaven",
  legalName: COMPANY.legal,
  url: SITE_URL,
  telephone: CONTACT.phone,
  email: CONTACT.email,
  vatID: COMPANY.gst,
  priceRange: "₹₹",
  address: { "@type": "PostalAddress", streetAddress: "No. 42, 2nd Floor, 100 Feet Road, Indiranagar", addressLocality: "Bengaluru", addressRegion: "Karnataka", postalCode: "560038", addressCountry: "IN" },
  areaServed: [{ "@type": "City", name: "Bengaluru" }, ...AREAS.map((n) => ({ "@type": "Place", name: `${n}, Bengaluru` }))],
  makesOffer: [
    { "@type": "Offer", name: "4-day Day Nanny Trial", price: "3499", priceCurrency: "INR" },
    { "@type": "Offer", name: "4-day 24-hr Nanny Trial", price: "4999", priceCurrency: "INR" },
    { "@type": "Offer", name: "Nutrition consultation", price: "1999", priceCurrency: "INR" },
    { "@type": "Offer", name: "Online paediatric & gynaecologist consultation", price: "1999", priceCurrency: "INR" },
  ],
};

export const viewport = { width: "device-width", initialScale: 1, themeColor: "#E76943" };

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${quicksand.variable} ${fraunces.variable}`}>
      <body>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
        <Nav />
        <main>{children}</main>
        <Footer />
        <WhatsAppFloat />
      </body>
    </html>
  );
}
