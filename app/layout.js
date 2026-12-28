import VisitTracker from "@/components/VisitTracker";
import { Nunito, Young_Serif, Roboto } from "next/font/google";
import Script from "next/script";

// Optional: set NEXT_PUBLIC_GA_ID (GA4, e.g. G-XXXXXXXXXX) and GOOGLE_SITE_VERIFICATION (Search Console token) in .env.
const GA_ID = process.env.NEXT_PUBLIC_GA_ID;
// Google Tag Manager is OFF by default; GA4 loads directly via NEXT_PUBLIC_GA_ID.
// To use GTM instead, set NEXT_PUBLIC_GTM_ID (e.g. GTM-585SRFMK) and add the GA4 tag inside the container.
const GTM_ID = process.env.NEXT_PUBLIC_GTM_ID || "off";
const GTM_ON = GTM_ID && GTM_ID !== "off";
import "./globals.css";
import Nav from "@/components/Nav";
import WhatsAppFloat from "@/components/WhatsAppFloat";
import { Footer } from "@/components/Sections";
import { SITE_URL, COMPANY, CONTACT, AREAS } from "@/lib/data";
import { SERVICES, AUDIENCES, getAudience, slimCatalogue } from "@/lib/audience";
import { refreshCatalogue } from "@/lib/catalogue";
import { HOME } from "@/lib/seo";

const body = Nunito({ subsets: ["latin"], weight: ["400", "500", "600", "700", "800"], variable: "--font-body", display: "swap" });
const price = Roboto({ subsets: ["latin"], weight: ["400", "500", "700"], variable: "--font-price", display: "swap" });
const heading = Young_Serif({ subsets: ["latin"], weight: "400", variable: "--font-heading", display: "swap" });

export const metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: HOME.title, template: "%s | Little Heaven" },
  description: HOME.description,
  applicationName: "Little Heaven",
  keywords: ["parenthood company Bengaluru", "baby care at home Bangalore", "newborn care Bengaluru", "postnatal care Bangalore", "baby hydrotherapy Bangalore", "child development activities Bangalore", "parent community Bengaluru"],
  authors: [{ name: "Little Heaven" }],
  creator: "Little Heaven",
  publisher: "Little Heaven",
  alternates: { canonical: "/" },
  openGraph: { type: "website", locale: "en_IN", siteName: "Little Heaven", url: "/", title: HOME.title, description: HOME.description },
  twitter: { card: "summary_large_image", title: HOME.title, description: HOME.description },
  formatDetection: { telephone: false, email: false, address: false },
  ...(process.env.GOOGLE_SITE_VERIFICATION ? { verification: { google: process.env.GOOGLE_SITE_VERIFICATION } } : {}),
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 } },
  other: { "geo.region": "IN-KA", "geo.placename": "Bengaluru" },
};

const organization = {
  "@type": ["Organization", "LocalBusiness"],
  "@id": `${SITE_URL}/#organization`,
  logo: `${SITE_URL}/icon.svg`,
  image: `${SITE_URL}/opengraph-image`,
  name: "Little Heaven",
  legalName: COMPANY.legal,
  slogan: "Everything Parenthood Needs. In One Place.",
  url: SITE_URL,
  telephone: CONTACT.phone,
  email: CONTACT.email,
  vatID: COMPANY.gst,
  address: { "@type": "PostalAddress", streetAddress: "Tejas Arcade, 527/B, Dr Rajkumar Rd, Rajajinagar", addressLocality: "Bengaluru", addressRegion: "Karnataka", postalCode: "560010", addressCountry: "IN" },
  description: "Little Heaven operates city by city. All services are open in Bengaluru, Karnataka.",
  areaServed: [{ "@type": "City", name: "Bengaluru" }, ...AREAS.map((n) => ({ "@type": "Place", name: `${n}, Bengaluru` }))],
};

const website = { "@type": "WebSite", "@id": `${SITE_URL}/#website`, url: SITE_URL, name: "Little Heaven", alternateName: ["Little Heaven Bengaluru", "littleheaven.in"], description: HOME.description, inLanguage: "en-IN", publisher: { "@id": `${SITE_URL}/#organization` } };
export const revalidate = 60; // plans and prices come from the CRM database, refreshed every minute
const buildLd = () => ({ "@context": "https://schema.org", "@graph": [{ ...organization, makesOffer: SERVICES.filter((s) => s.status === "available").map((s) => ({ "@type": "Offer", itemOffered: { "@type": "Service", name: s.title, category: getAudience(s.audiences[0]).title } })) }, website] });

export const viewport = { width: "device-width", initialScale: 1, themeColor: "#142D52" };

export default async function RootLayout({ children }) {
  await refreshCatalogue();
  const jsonLd = buildLd();
  return (
    <html lang="en-IN" className={`${body.variable} ${heading.variable} ${price.variable}`}>
      <body>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
        {GTM_ON && (
          <>
            <Script id="gtm" strategy="afterInteractive">{`window.dataLayer=window.dataLayer||[];window.dataLayer.push({'gtm.start':new Date().getTime(),event:'gtm.js'});`}</Script>
            <Script src={`https://www.googletagmanager.com/gtm.js?id=${GTM_ID}`} strategy="afterInteractive" />
            <noscript><iframe src={`https://www.googletagmanager.com/ns.html?id=${GTM_ID}`} height="0" width="0" style={{ display: "none", visibility: "hidden" }} /></noscript>
          </>
        )}
        {GA_ID && !GTM_ON && (
          <>
            <Script src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`} strategy="afterInteractive" />
            <Script id="ga4" strategy="afterInteractive">{`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}gtag('js',new Date());gtag('config','${GA_ID}');`}</Script>
          </>
        )}
        <VisitTracker />
        <Nav catalogue={slimCatalogue()} />
        <main>{children}</main>
        <Footer />
        <WhatsAppFloat />
      </body>
    </html>
  );
}
