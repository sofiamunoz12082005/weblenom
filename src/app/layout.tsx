import type { Metadata } from "next";
import { Inter, Instrument_Serif } from "next/font/google";
import SmoothScroll from "@/components/SmoothScroll";
import Nav from "@/components/Nav";
import Cursor from "@/components/Cursor";
import Prefs from "@/components/Prefs";
import { indexable, organizationJsonLd, siteUrl } from "@/lib/seo";
import "./globals.css";

const sans = Inter({ variable: "--font-sans-family", subsets: ["latin"] });
const serif = Instrument_Serif({
  variable: "--font-serif-family",
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
});

export const metadata: Metadata = {
  title: "LENOM — Leemos la cultura, construimos comunicación",
  description:
    "LENOM Posh Branding. Agencia de comunicación, relaciones públicas y producción. CDMX — Madrid, desde 2007.",
  metadataBase: new URL(siteUrl),
  alternates: { canonical: "/" },
  keywords: ["agencia de relaciones públicas", "agencia de comunicación", "PR CDMX", "PR Madrid", "branding", "producción de eventos", "influencer marketing", "moda", "belleza", "lujo"],
  openGraph: { type: "website", siteName: "LENOM Posh Branding", locale: "es_ES", alternateLocale: ["es_MX", "en_US"] },
  // Prototipo: no indexar hasta que LENOM apruebe (SITE_INDEXABLE=true)
  robots: indexable ? { index: true, follow: true } : { index: false, follow: false },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="es" className={`${sans.variable} ${serif.variable} antialiased`}>
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd()).replace(/</g, "\\u003c") }}
        />
        <Prefs>
          <SmoothScroll />
          <Cursor />
          <Nav />
          {children}
        </Prefs>
      </body>
    </html>
  );
}
