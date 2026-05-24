import type { Metadata } from "next";
import { Bodoni_Moda, Jost, Cormorant_Garamond } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import WhatsAppFloat from "@/components/WhatsAppFloat";

// Bodoni Moda — extreme thick-thin stroke contrast. Used by Vogue, Harper's
// Bazaar, and Italian luxury brands. Unmistakably high-fashion and premium.
const bodoni = Bodoni_Moda({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800", "900"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
});

// Jost — geometric modern sans-serif used by luxury property brands.
// Clean, minimal, pairs perfectly with classical serifs.
const jost = Jost({
  subsets: ["latin"],
  weight: ["200", "300", "400", "500", "600"],
  variable: "--font-dm",
  display: "swap",
});

// Cormorant Garamond — ultra-thin strokes for stat numbers.
const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  style: ["normal", "italic"],
  variable: "--font-number",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://urbannest.in"),
  title: {
    default: "Urban Nest — Premium Ladies PG in Kharadi, Pune",
    template: "%s | Urban Nest Kharadi",
  },
  description:
    "Premium ladies-only PG accommodation in Kharadi, Pune. 5 minutes from EON IT Park & WTC. Fully furnished rooms with AC, Wi-Fi, housekeeping & 24/7 security. Call 080077 99365.",
  keywords: [
    "ladies PG Kharadi Pune",
    "PG near EON IT Park",
    "women PG Kharadi",
    "furnished PG Pune",
    "PG near WTC Kharadi",
    "ladies hostel Kharadi",
    "urban nest Pune",
    "premium PG Pune",
  ],
  openGraph: {
    type: "website",
    locale: "en_IN",
    siteName: "Urban Nest",
    title: "Urban Nest — Premium Ladies PG in Kharadi, Pune",
    description:
      "Premium ladies-only PG accommodation in Kharadi, Pune. 5 minutes from EON IT Park & WTC. Fully furnished with AC, Wi-Fi, 24/7 security.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Urban Nest — Premium Ladies PG in Kharadi, Pune",
    description:
      "Premium ladies-only PG in Kharadi, Pune. 5 min from EON IT Park.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${bodoni.variable} ${jost.variable} ${cormorant.variable}`}
    >
      <body className="bg-[#FAF8F4] text-[#2C2820] font-dm antialiased">
        <Navbar />
        <main>{children}</main>
        <Footer />
        <WhatsAppFloat />
      </body>
    </html>
  );
}
