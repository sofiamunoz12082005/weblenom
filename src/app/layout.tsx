import type { Metadata } from "next";
import { Inter, Instrument_Serif } from "next/font/google";
import SmoothScroll from "@/components/SmoothScroll";
import Nav from "@/components/Nav";
import Cursor from "@/components/Cursor";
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
  robots: { index: false, follow: false }, // prototipo: no indexar
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="es" className={`${sans.variable} ${serif.variable} antialiased`}>
      <body>
        <SmoothScroll />
        <Cursor />
        <Nav />
        {children}
      </body>
    </html>
  );
}
