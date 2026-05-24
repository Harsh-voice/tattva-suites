import type { Metadata } from "next";
import Link from "next/link";
import { MessageCircle, Camera } from "lucide-react";
import TrustBar from "@/components/TrustBar";
import SectionReveal from "@/components/SectionReveal";

export const metadata: Metadata = {
  title: "Gallery",
  description:
    "Photo gallery of Urban Nest boutique hotel in Kharadi, Pune. View suite interiors, private rooms, balconies, and common areas.",
  keywords: [
    "boutique hotel Kharadi photos",
    "hotel rooms Kharadi Pune gallery",
    "service apartments Kharadi interior",
  ],
};

const WA_LINK =
  "https://wa.me/918007799365?text=Hi%2C%20I%20would%20like%20to%20book%20a%20room%20at%20Urban%20Nest.";

const GRID = [
  { label: "Premier Suite — Living Area", bg: "from-[#2C2820] to-[#1A1714]", span: "lg:col-span-2 lg:row-span-2" },
  { label: "Signature King Room — Private Balcony", bg: "from-[#3D352C] to-[#2C2820]", span: "" },
  { label: "Deluxe Balcony Room", bg: "from-[#1A1714] to-[#2C2820]", span: "" },
  { label: "Study Desk and Wardrobe", bg: "from-[#2C2820] to-[#3D352C]", span: "" },
  { label: "Executive Suite — Bedroom", bg: "from-[#3D352C] to-[#1A1714]", span: "" },
  { label: "Balcony View", bg: "from-[#1A1714] to-[#3D352C]", span: "" },
  { label: "Kitchen — Premier Suite", bg: "from-[#2C2820] to-[#1A1714]", span: "" },
  { label: "Building Entrance", bg: "from-[#3D352C] to-[#2C2820]", span: "lg:col-span-2" },
];

const ROOMS_PREVIEW = [
  { label: "Premier Suite", slug: "premier-suite", count: 4, bg: "from-[#2C2820] to-[#1A1714]" },
  { label: "Executive Suite", slug: "executive-suite", count: 4, bg: "from-[#1A1714] to-[#2C2820]" },
  { label: "Signature King Room", slug: "signature-king", count: 4, bg: "from-[#3D352C] to-[#2C2820]" },
  { label: "Deluxe Balcony Room", slug: "deluxe-balcony", count: 7, bg: "from-[#2C2820] to-[#3D352C]" },
];

export default function GalleryPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative pt-40 pb-20 bg-[#1A1714] overflow-hidden">
        <div
          className="absolute inset-0 pointer-events-none opacity-30"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)' opacity='1'/%3E%3C/svg%3E")`,
            backgroundSize: "256px",
          }}
        />
        <div className="relative z-10 max-w-[1200px] mx-auto px-6 lg:px-10">
          <div className="flex items-end justify-between gap-8">
            <div>
              <p
                className="font-ui uppercase text-[#BFA06A] mb-6"
                style={{ fontSize: "11px", fontWeight: 300, letterSpacing: "0.28em" }}
              >
                Gallery
              </p>
              <h1
                className="font-display font-normal text-white leading-[0.92]"
                style={{ fontSize: "clamp(52px, 8vw, 88px)", letterSpacing: "0.04em" }}
              >
                See it before
                <br />
                <em style={{ color: "#BFA06A", fontStyle: "italic", fontFamily: "var(--font-body)" }}>you decide.</em>
              </h1>
            </div>
            <p className="hidden lg:block font-body text-white/35 max-w-xs text-right">
              Professional photography in progress. Visit us for a live room
              tour or request a video walkthrough on WhatsApp.
            </p>
          </div>
        </div>
      </section>

      <TrustBar />

      {/* Main Grid */}
      <section className="py-20 lg:py-24 bg-[#FAF8F4]">
        <div className="max-w-[1200px] mx-auto px-6 lg:px-10">
          <SectionReveal>
            <p
              className="font-ui uppercase text-[#BFA06A] mb-10"
              style={{ fontSize: "11px", fontWeight: 300, letterSpacing: "0.22em" }}
            >
              All Spaces
            </p>
          </SectionReveal>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 lg:grid-rows-3">
            {GRID.map(({ label, bg, span }, i) => (
              <SectionReveal key={label} delay={i * 0.07}>
                <div
                  className={`group relative bg-gradient-to-br ${bg} overflow-hidden cursor-pointer ${span} ${span.includes("row-span") ? "min-h-[320px]" : "aspect-square"}`}
                >
                  <div className="absolute inset-0 flex items-center justify-center">
                    <Camera
                      size={28}
                      strokeWidth={1}
                      className="text-white/10"
                    />
                  </div>
                  <div className="absolute inset-0 flex items-end p-5 opacity-0 group-hover:opacity-100 bg-gradient-to-t from-black/70 to-transparent transition-all duration-300">
                    <span className="font-ui text-sm text-white tracking-[0.1em]">{label}</span>
                  </div>
                  <div className="absolute top-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <span className="font-ui text-[10px] tracking-widest uppercase text-white/50">
                      Preview
                    </span>
                  </div>
                </div>
              </SectionReveal>
            ))}
          </div>

          <SectionReveal delay={0.4}>
            <div className="mt-8 bg-[#F5EFE6] border border-[#E8DDD0] p-6 flex flex-col sm:flex-row items-center justify-between gap-4">
              <div>
                <p className="font-ui text-sm font-medium text-[#2C2820] tracking-[0.1em] uppercase">
                  Want to see the actual rooms?
                </p>
                <p className="font-body text-xs text-[#7A6E63] mt-0.5" style={{ fontStyle: "italic" }}>
                  Schedule a live tour or request a WhatsApp video walkthrough
                </p>
              </div>
              <a
                href={WA_LINK}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 bg-[#BFA06A] hover:bg-[#D4B88A] text-[#1A1714] font-ui font-medium uppercase tracking-[0.18em] text-[11px] px-6 py-3 transition-all duration-200 whitespace-nowrap"
              >
                <MessageCircle size={15} />
                Request a Tour
              </a>
            </div>
          </SectionReveal>
        </div>
      </section>

      {/* By Room Type */}
      <section className="py-20 lg:py-24 bg-[#1A1714]">
        <div className="max-w-[1200px] mx-auto px-6 lg:px-10">
          <SectionReveal>
            <p
              className="font-ui uppercase text-[#BFA06A] mb-4"
              style={{ fontSize: "11px", fontWeight: 300, letterSpacing: "0.22em" }}
            >
              By Room Type
            </p>
            <h2
              className="font-display font-normal text-white mb-12"
              style={{ fontSize: "clamp(28px, 3vw, 40px)", letterSpacing: "0.06em" }}
            >
              Browse by accommodation
            </h2>
          </SectionReveal>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {ROOMS_PREVIEW.map(({ label, slug, count, bg }, i) => (
              <SectionReveal key={label} delay={i * 0.1}>
                <Link href={`/rooms/${slug}`} className="group block">
                  <div
                    className={`aspect-[3/4] bg-gradient-to-br ${bg} relative overflow-hidden mb-3`}
                  >
                    <div className="absolute inset-0 flex items-end p-5 opacity-0 group-hover:opacity-100 bg-gradient-to-t from-black/60 to-transparent transition-opacity duration-300">
                      <span className="font-ui text-sm text-white tracking-[0.15em] uppercase">
                        View Room
                      </span>
                    </div>
                  </div>
                  <p className="font-ui text-sm text-white/70 group-hover:text-[#BFA06A] transition-colors tracking-[0.08em]">
                    {label}
                  </p>
                  <p className="font-body text-xs text-[#7A6E63]" style={{ fontStyle: "italic" }}>
                    {count} units
                  </p>
                </Link>
              </SectionReveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
