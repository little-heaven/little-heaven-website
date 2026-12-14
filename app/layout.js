import { Nunito, Young_Serif } from "next/font/google";
import "./globals.css";
import Nav from "@/components/Nav";
import WhatsAppFloat from "@/components/WhatsAppFloat";
import { Footer } from "@/components/Sections";
import { SITE_URL, COMPANY, CONTACT, AREAS, categories } from "@/lib/data";

const body = Nunito({ subsets: ["latin"], weight: ["400", "500", "600", "700", "800"], variable: "--font-body", display: "swap" });
const heading = Young_Serif({ subsets: ["latin"], weight: "400", variable: "--font-heading", display: "swap" });

export const metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: "Little Heaven – Everything Parenthood Needs. In One Place.", template: "%s | Little Heaven" },
  description: "Little Heaven is a parenthood company in Bengaluru: baby care, nanny services, mother wellness, consultations, child development, children's interests, family experiences and community.",
  keywords: ["parenthood company Bengaluru", "baby care at home Bangalore", "nanny services Bengaluru", "postnatal care Bangalore", "baby hydrotherapy Bangalore", "child development activities Bangalore", "parent community Bengaluru"],
  alternates: { canonical: "/" },
  openGraph: { type: "website", locale: "en_IN", siteName: "Little Heaven", title: "Little Heaven – Everything Parenthood Needs. In One Place.", description: "Care. Discover. Nurture. Grow. Baby care, mother wellness, development, consultations, experiences and community." },
  other: { "geo.region": "IN-KA", "geo.placename": "Bengaluru" },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "Little Heaven",
  legalName: COMPANY.legal,
  slogan: "Everything Parenthood Needs. In One Place.",
  url: SITE_URL,
  telephone: CONTACT.phone,
  email: CONTACT.email,
  vatID: COMPANY.gst,
  address: { "@type": "PostalAddress", streetAddress: "No. 42, 2nd Floor, 100 Feet Road, Indiranagar", addressLocality: "Bengaluru", addressRegion: "Karnataka", postalCode: "560038", addressCountry: "IN" },
  description: "Little Heaven operates city by city. All services are open in Bengaluru, Karnataka.",
  areaServed: [{ "@type": "City", name: "Bengaluru" }, ...AREAS.map((n) => ({ "@type": "Place", name: `${n}, Bengaluru` }))],
  makesOffer: categories.flatMap((c) => c.services.filter((s) => s.status === "available").map((s) => ({
    "@type": "Offer", itemOffered: { "@type": "Service", name: s.title, category: c.title },
    ...(s.price ? { price: String(s.price), priceCurrency: "INR" } : {}),
  }))),
};

export const viewport = { width: "device-width", initialScale: 1, themeColor: "#142D52" };

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${body.variable} ${heading.variable}`}>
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
