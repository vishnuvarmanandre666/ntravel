import type { Metadata, Viewport } from "next";
import { Outfit, Plus_Jakarta_Sans } from "next/font/google";
import Footer from "@/components/layout/Footer";
import Navbar from "@/components/layout/Navbar";
import WhatsAppButton from "@/components/layout/WhatsAppButton";
import ScrollEffects from "@/components/ui/ScrollEffects";
import { site } from "@/data/site";
import "./globals.css";

const body = Plus_Jakarta_Sans({ subsets: ["latin"], variable: "--font-body" });
const heading = Outfit({ subsets: ["latin"], variable: "--font-heading" });

const title = "Ntravel | Tours & Travel Company in Hyderabad";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: title, template: "%s | NTRAVELS" },
  description: site.description,
  keywords: ["Hyderabad travel agency", "tour packages from Hyderabad", "pilgrimage tours", "Tirupati tour", "bus hire Hyderabad", "tempo traveller"],
  openGraph: { type: "website", siteName: site.name, title, description: site.description, locale: "en_IN", url: "/" },
  twitter: { card: "summary_large_image", title, description: site.description },
};

export const viewport: Viewport = { themeColor: "#03141f" };

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "TravelAgency",
  name: site.name,
  description: site.description,
  url: site.url,
  address: { "@type": "PostalAddress", addressLocality: "Hyderabad", addressRegion: "Telangana", addressCountry: "IN" },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-IN" className={`${body.variable} ${heading.variable}`} data-scroll-behavior="smooth">
      <body className="font-sans antialiased">
        <a href="#main" className="btn btn-sun fixed left-3 top-3 z-[60] -translate-y-24 focus:translate-y-0">Skip to content</a>
        <ScrollEffects />
        <Navbar />
        <main id="main">{children}</main>
        <Footer />
        <WhatsAppButton />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      </body>
    </html>
  );
}
