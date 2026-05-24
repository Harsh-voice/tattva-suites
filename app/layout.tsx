import type { Metadata } from "next";
import { Cinzel, EB_Garamond, Jost } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import WhatsAppFloat from "@/components/WhatsAppFloat";

const cinzel = Cinzel({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-display",
  display: "swap",
});

const ebGaramond = EB_Garamond({
  subsets: ["latin"],
  weight: ["400", "500"],
  style: ["normal", "italic"],
  variable: "--font-body",
  display: "swap",
});

const jost = Jost({
  subsets: ["latin"],
  weight: ["300", "400", "500"],
  variable: "--font-ui",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://urbannest.in"),
  title: {
    default: "Urban Nest — Boutique Hotel & Serviced Apartments, Kharadi Pune",
    template: "%s | Urban Nest Kharadi",
  },
  description:
    "Urban Nest is a boutique hotel and serviced apartments in Kharadi, Pune. 5 minutes from EON IT Park. Daily housekeeping, room service, 24-hour reception. From Rs. 2,800 per night.",
  keywords: [
    "boutique hotel Kharadi Pune",
    "service apartments Kharadi",
    "hotel near Kharadi IT park",
    "short stay apartments Pune",
    "corporate stay Kharadi",
    "premium hotel Mundwa road",
    "hotel near EON IT Park",
    "serviced apartments Pune",
  ],
  openGraph: {
    type: "website",
    locale: "en_IN",
    siteName: "Urban Nest",
    title: "Urban Nest — Boutique Hotel & Serviced Apartments, Kharadi Pune",
    description:
      "Boutique hotel and serviced apartments in Kharadi, Pune. 5 minutes from EON IT Park. Daily housekeeping, room service, 24-hour reception.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Urban Nest — Boutique Hotel & Serviced Apartments, Kharadi Pune",
    description:
      "Boutique hotel in Kharadi, Pune. 5 min from EON IT Park. From Rs. 2,800 / night.",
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
      className={`${cinzel.variable} ${ebGaramond.variable} ${jost.variable}`}
    >
      <body className="bg-[#FAF8F4] text-[#2C2820] font-ui antialiased">
        <Navbar />
        <main>{children}</main>
        <Footer />
        <WhatsAppFloat />
      </body>
    </html>
  );
}
