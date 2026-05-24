import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  MessageCircle,
  Phone,
  MapPin,
  Wifi,
  Wind,
  Shield,
  Layers,
  Car,
  Sparkles,
  Zap,
  Sun,
} from "lucide-react";
import HeroSection from "@/components/home/HeroSection";
import TrustBar from "@/components/TrustBar";
import SectionReveal from "@/components/SectionReveal";
import RoomCard from "@/components/RoomCard";
import { rooms } from "@/data/rooms";

export const metadata: Metadata = {
  title: "Urban Nest — Premium Ladies PG in Kharadi, Pune",
  description:
    "Premium ladies-only PG in Kharadi, Pune. 5 min from EON IT Park & WTC. 19 fully furnished units with AC, Wi-Fi, balconies & 24/7 security.",
};

const WA_LINK =
  "https://wa.me/918007799365?text=Hi%2C%20I'm%20interested%20in%20a%20room%20at%20Urban%20Nest";

const AMENITY_STRIP = [
  { label: "High-Speed Wi-Fi", Icon: Wifi },
  { label: "Split AC", Icon: Wind },
  { label: "24/7 Security", Icon: Shield },
  { label: "Private Balconies", Icon: Sun },
  { label: "Laundry Service", Icon: Layers },
  { label: "Parking", Icon: Car },
  { label: "Housekeeping", Icon: Sparkles },
  { label: "Power Backup", Icon: Zap },
];

const LANDMARKS = [
  { num: "01", name: "EON IT Park", dist: "2.1 km · ~5 min" },
  { num: "02", name: "World Trade Centre", dist: "2.4 km · ~6 min" },
  { num: "03", name: "Shell Petrol Pump", dist: "0.1 km · 1 min walk" },
  { num: "04", name: "Sai Bharat Gas Agency", dist: "50 m · next door" },
  { num: "05", name: "D-Mart & Supermarkets", dist: "< 1 km · ~3 min" },
  { num: "06", name: "Columbia Asia Hospital", dist: "1.8 km · ~5 min" },
];

const GALLERY_PLACEHOLDERS = [
  { label: "3 BHK Suite", bg: "from-[#2C2820] to-[#1A1714]" },
  { label: "King Room", bg: "from-[#3D352C] to-[#2C2820]" },
  { label: "Common Area", bg: "from-[#1A1714] to-[#2C2820]" },
  { label: "Balcony View", bg: "from-[#2C2820] to-[#3D352C]" },
];

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <TrustBar />

      {/* ── About Teaser ── */}
      <section className="py-24 lg:py-36 bg-[#FAF8F4] overflow-hidden">
        <div className="max-w-[1200px] mx-auto px-6 lg:px-10">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <SectionReveal direction="left">
              <div className="relative">
                {/* Background watermark "01" */}
                <span
                  className="absolute -top-6 -left-4 font-cormorant font-bold text-[#1A1714] select-none pointer-events-none leading-none z-0"
                  style={{ fontSize: "200px", opacity: 0.04 }}
                >
                  01
                </span>

                <div className="aspect-[4/3] bg-[#1A1714] flex items-end p-10 overflow-hidden relative z-10">
                  {/* Rotated vertical text along left edge */}
                  <div
                    className="absolute left-0 top-0 bottom-0 flex items-center justify-center"
                    style={{ width: "36px" }}
                  >
                    <span
                      className="font-dm text-[#BFA06A] tracking-[0.22em] uppercase select-none"
                      style={{
                        fontSize: "8px",
                        fontWeight: 500,
                        writingMode: "vertical-rl",
                        transform: "rotate(180deg)",
                        whiteSpace: "nowrap",
                      }}
                    >
                      WHERE KHARADI WORKS, WE LIVE
                    </span>
                  </div>

                  <span className="absolute top-4 right-6 font-cormorant text-[140px] font-bold text-white/[0.04] leading-none select-none pointer-events-none">
                    19
                  </span>
                  <div className="relative z-10 ml-6">
                    <p className="font-dm text-[10px] tracking-[0.2em] uppercase text-[#BFA06A] mb-2">
                      Established 2024
                    </p>
                    <p className="font-cormorant text-2xl text-white font-medium leading-snug">
                      19 units, one address —<br />
                      Pune&apos;s finest ladies PG.
                    </p>
                  </div>
                </div>
                <div className="absolute -bottom-4 -right-4 w-20 h-20 border-r-2 border-b-2 border-[#BFA06A]/50 z-10" />
              </div>
            </SectionReveal>

            <SectionReveal direction="right" delay={0.15}>
              <div>
                <p className="font-dm text-[11px] tracking-[0.2em] uppercase text-[#BFA06A] mb-5">
                  About Urban Nest
                </p>
                <h2 className="font-cormorant font-bold text-[#1A1714] leading-tight mb-6"
                  style={{ fontSize: "clamp(36px, 4vw, 52px)" }}
                >
                  Built for women who don&apos;t want to choose between a career
                  and a home.
                </h2>
                <p className="font-dm text-[#7A6E63] leading-relaxed mb-8" style={{ fontWeight: 300 }}>
                  Urban Nest exists because the best women in Kharadi&apos;s IT
                  corridor deserve accommodation that matches their ambition. Not
                  a bunk in a shared room. Not a room that smells like compromise.
                  A real, private, well-run space — five minutes from where you
                  work.
                </p>
                <Link
                  href="/about"
                  className="inline-flex items-center gap-2 font-dm text-sm font-medium text-[#1A1714] border-b border-[#1A1714] pb-0.5 hover:text-[#BFA06A] hover:border-[#BFA06A] transition-colors group"
                >
                  Our Story
                  <ArrowRight
                    size={14}
                    className="group-hover:translate-x-1 transition-transform"
                  />
                </Link>
              </div>
            </SectionReveal>
          </div>
        </div>
      </section>

      {/* ── Rooms ── */}
      <section className="py-24 lg:py-36 bg-[#F5EFE6]">
        <div className="max-w-[1200px] mx-auto px-6 lg:px-10">
          <SectionReveal>
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-14">
              <div>
                {/* Chapter label */}
                <p className="font-dm text-[10px] tracking-[0.3em] uppercase text-[#BFA06A] mb-2">
                  04 ROOM TYPES
                </p>
                <h2
                  className="font-cormorant font-bold text-[#1A1714] leading-tight"
                  style={{ fontSize: "clamp(48px, 6vw, 72px)" }}
                >
                  Four room types.
                  <br />
                  One standard of living.
                </h2>
              </div>
              <Link
                href="/rooms"
                className="inline-flex items-center gap-2 font-dm text-sm text-[#7A6E63] hover:text-[#1A1714] transition-colors whitespace-nowrap group"
              >
                View all rooms
                <ArrowRight
                  size={14}
                  className="group-hover:translate-x-1 transition-transform"
                />
              </Link>
            </div>
          </SectionReveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {rooms.map((room, i) => (
              <SectionReveal key={room.slug} delay={i * 0.1}>
                <RoomCard room={room} index={i} />
              </SectionReveal>
            ))}
          </div>

          <SectionReveal delay={0.4}>
            <div className="mt-10 pt-10 border-t border-[#E8DDD0] flex flex-col sm:flex-row items-center justify-between gap-4">
              <p className="font-dm text-sm text-[#7A6E63]">
                4.4★ on Google · Ladies-only · Kharadi, Pune
              </p>
              <a
                href={WA_LINK}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 bg-[#BFA06A] hover:bg-[#D4B88A] text-[#1A1714] font-dm text-sm font-medium px-6 py-3 transition-all duration-200"
              >
                <MessageCircle size={15} />
                Check Availability on WhatsApp
              </a>
            </div>
          </SectionReveal>
        </div>
      </section>

      {/* ── Location Advantage ── */}
      <section className="py-24 lg:py-36 bg-[#FAF8F4]">
        <div className="max-w-[1200px] mx-auto px-6 lg:px-10">
          {/* Thin gold rule above section */}
          <div
            className="mb-16 lg:mb-20"
            style={{ height: "1px", background: "rgba(191,160,106,0.25)" }}
          />

          <div className="grid lg:grid-cols-[1fr_1px_1fr] gap-0 lg:gap-16 items-start">
            <div className="lg:pr-16">
              <SectionReveal>
                <p className="font-dm text-[11px] tracking-[0.2em] uppercase text-[#BFA06A] mb-4">
                  Location
                </p>
                <h2
                  className="font-cormorant font-bold text-[#1A1714] leading-tight mb-10"
                  style={{ fontSize: "clamp(36px, 4vw, 52px)" }}
                >
                  You&apos;re 5 minutes from Pune&apos;s biggest IT park.
                </h2>
              </SectionReveal>
              <div className="grid grid-cols-2 gap-px bg-[#E8DDD0]">
                {[
                  { value: "5", unit: "min", label: "EON IT Park" },
                  { value: "6", unit: "min", label: "WTC Kharadi" },
                  { value: "12", unit: "min", label: "Pune Airport" },
                  { value: "1", unit: "min", label: "Shell Pump" },
                ].map(({ value, unit, label }, i) => (
                  <SectionReveal key={label} delay={i * 0.1}>
                    <div className="bg-[#FAF8F4] p-6">
                      <p
                        className="font-cormorant font-bold text-[#BFA06A] leading-none mb-1"
                        style={{ fontSize: "72px" }}
                      >
                        {value}
                        <span
                          className="font-dm text-[#BFA06A]"
                          style={{ fontSize: "18px", fontWeight: 300, marginLeft: "4px" }}
                        >
                          {unit}
                        </span>
                      </p>
                      <p className="font-dm text-xs text-[#7A6E63] tracking-wide">{label}</p>
                    </div>
                  </SectionReveal>
                ))}
              </div>
            </div>

            <div className="hidden lg:block w-px h-full bg-[#E8DDD0] self-stretch" />

            <div className="mt-12 lg:mt-0 lg:pl-16">
              <SectionReveal delay={0.2}>
                <p className="font-dm text-[11px] tracking-[0.2em] uppercase text-[#BFA06A] mb-6">
                  Nearby landmarks
                </p>
                <ul>
                  {LANDMARKS.map(({ num, name, dist }) => (
                    <li
                      key={num}
                      className="flex items-center gap-5 py-4 border-b border-[#F0E8DE] last:border-0"
                    >
                      <span className="font-dm text-[11px] text-[#BFA06A] tracking-wider w-6 shrink-0">
                        {num}
                      </span>
                      <div className="flex-1 min-w-0">
                        <p className="font-dm text-sm font-medium text-[#2C2820]">
                          {name}
                        </p>
                        <p className="font-dm text-xs text-[#7A6E63]">{dist}</p>
                      </div>
                      <MapPin size={13} className="text-[#BFA06A]/60 shrink-0" />
                    </li>
                  ))}
                </ul>
                <Link
                  href="/location"
                  className="inline-flex items-center gap-2 font-dm text-sm font-medium text-[#1A1714] border-b border-[#1A1714] pb-0.5 hover:text-[#BFA06A] hover:border-[#BFA06A] transition-colors group mt-7"
                >
                  Full directions & map
                  <ArrowRight
                    size={14}
                    className="group-hover:translate-x-1 transition-transform"
                  />
                </Link>
              </SectionReveal>
            </div>
          </div>
        </div>
      </section>

      {/* ── Amenities Strip ── */}
      <section className="py-20 bg-[#1A1714] border-y border-[#2C2820]">
        <div className="max-w-[1200px] mx-auto px-6 lg:px-10">
          <SectionReveal>
            <p className="font-dm text-[10px] tracking-[0.3em] uppercase text-[#BFA06A] text-center mb-12">
              Every room includes
            </p>
          </SectionReveal>
          <div className="grid grid-cols-4 lg:grid-cols-8 gap-6 lg:gap-10">
            {AMENITY_STRIP.map(({ label, Icon }, i) => (
              <SectionReveal key={label} delay={i * 0.06}>
                <div className="flex flex-col items-center gap-3.5 group cursor-default">
                  <div
                    className="w-14 h-14 border border-[#2C2820] flex items-center justify-center transition-all duration-300 group-hover:border-[#BFA06A] group-hover:shadow-[0_0_16px_rgba(191,160,106,0.18)]"
                  >
                    <Icon
                      size={20}
                      strokeWidth={1.5}
                      className="text-[#7A6E63] group-hover:text-[#BFA06A] transition-colors duration-300"
                    />
                  </div>
                  <span className="font-dm text-[11px] text-[#7A6E63] text-center leading-tight">
                    {label}
                  </span>
                </div>
              </SectionReveal>
            ))}
          </div>
          <SectionReveal delay={0.5}>
            <div className="text-center mt-12">
              <Link
                href="/amenities"
                className="font-dm text-xs tracking-[0.18em] uppercase text-[#BFA06A] hover:text-[#D4B88A] transition-colors"
              >
                Full amenities list →
              </Link>
            </div>
          </SectionReveal>
        </div>
      </section>

      {/* ── Gallery Teaser — Editorial Bento Grid ── */}
      <section className="py-24 lg:py-36 bg-[#FAF8F4]">
        <div className="max-w-[1200px] mx-auto px-6 lg:px-10">
          <SectionReveal>
            <div className="flex items-end justify-between mb-10">
              <div>
                <p className="font-dm text-[11px] tracking-[0.2em] uppercase text-[#BFA06A] mb-3">
                  Gallery
                </p>
                <h2
                  className="font-cormorant font-bold text-[#1A1714]"
                  style={{ fontSize: "clamp(36px, 4vw, 52px)" }}
                >
                  See the space.
                </h2>
              </div>
              <Link
                href="/gallery"
                className="hidden sm:inline-flex items-center gap-2 font-dm text-sm text-[#7A6E63] hover:text-[#1A1714] transition-colors group"
              >
                Full gallery
                <ArrowRight
                  size={14}
                  className="group-hover:translate-x-1 transition-transform"
                />
              </Link>
            </div>
          </SectionReveal>

          {/* Asymmetric editorial bento grid */}
          <div className="grid grid-cols-2 lg:grid-cols-3 gap-3" style={{ gridAutoRows: "240px" }}>
            {/* Image 1: 2-col × 2-row (large hero) */}
            <SectionReveal delay={0}>
              <div
                className={`group bg-gradient-to-br ${GALLERY_PLACEHOLDERS[0].bg} overflow-hidden relative cursor-pointer col-span-1 lg:col-span-2 row-span-2`}
                style={{ height: "100%" }}
              >
                <div className="absolute inset-0 flex items-center justify-center">
                  <span className="font-cormorant text-8xl text-white/[0.05] font-bold select-none">
                    {GALLERY_PLACEHOLDERS[0].label.charAt(0)}
                  </span>
                </div>
                <div className="absolute inset-0 flex items-end p-7 opacity-0 group-hover:opacity-100 bg-gradient-to-t from-black/60 to-transparent transition-opacity duration-300">
                  <span className="font-dm text-sm text-white tracking-wide">{GALLERY_PLACEHOLDERS[0].label}</span>
                </div>
              </div>
            </SectionReveal>

            {/* Image 2: 1-col × 1-row */}
            <SectionReveal delay={0.1}>
              <div
                className={`group bg-gradient-to-br ${GALLERY_PLACEHOLDERS[1].bg} overflow-hidden relative cursor-pointer`}
                style={{ height: "100%" }}
              >
                <div className="absolute inset-0 flex items-center justify-center">
                  <span className="font-cormorant text-6xl text-white/[0.05] font-bold select-none">
                    {GALLERY_PLACEHOLDERS[1].label.charAt(0)}
                  </span>
                </div>
                <div className="absolute inset-0 flex items-end p-5 opacity-0 group-hover:opacity-100 bg-gradient-to-t from-black/60 to-transparent transition-opacity duration-300">
                  <span className="font-dm text-sm text-white">{GALLERY_PLACEHOLDERS[1].label}</span>
                </div>
              </div>
            </SectionReveal>

            {/* Image 3: 1-col × 1-row */}
            <SectionReveal delay={0.15}>
              <div
                className={`group bg-gradient-to-br ${GALLERY_PLACEHOLDERS[2].bg} overflow-hidden relative cursor-pointer`}
                style={{ height: "100%" }}
              >
                <div className="absolute inset-0 flex items-center justify-center">
                  <span className="font-cormorant text-6xl text-white/[0.05] font-bold select-none">
                    {GALLERY_PLACEHOLDERS[2].label.charAt(0)}
                  </span>
                </div>
                <div className="absolute inset-0 flex items-end p-5 opacity-0 group-hover:opacity-100 bg-gradient-to-t from-black/60 to-transparent transition-opacity duration-300">
                  <span className="font-dm text-sm text-white">{GALLERY_PLACEHOLDERS[2].label}</span>
                </div>
              </div>
            </SectionReveal>

            {/* Image 4: 2-col × 1-row banner */}
            <SectionReveal delay={0.2}>
              <div
                className={`group bg-gradient-to-br ${GALLERY_PLACEHOLDERS[3].bg} overflow-hidden relative cursor-pointer col-span-2 lg:col-span-3`}
                style={{ height: "100%" }}
              >
                <div className="absolute inset-0 flex items-center justify-center">
                  <span className="font-cormorant text-8xl text-white/[0.05] font-bold select-none">
                    {GALLERY_PLACEHOLDERS[3].label.charAt(0)}
                  </span>
                </div>
                <div className="absolute inset-0 flex items-end p-7 opacity-0 group-hover:opacity-100 bg-gradient-to-t from-black/60 to-transparent transition-opacity duration-300">
                  <span className="font-dm text-sm text-white tracking-wide">{GALLERY_PLACEHOLDERS[3].label}</span>
                </div>
              </div>
            </SectionReveal>
          </div>

          <SectionReveal delay={0.4}>
            <p className="font-dm text-xs text-[#7A6E63] text-center mt-6">
              Professional photo shoot in progress — visit us for a live tour
            </p>
          </SectionReveal>
        </div>
      </section>

      {/* ── CTA Section ── */}
      <section className="py-28 lg:py-40 relative overflow-hidden" style={{
        background: "linear-gradient(135deg, #1A1714 0%, #201C17 50%, #1A1410 100%)",
      }}>
        {/* Subtle warm radial glow */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              "radial-gradient(ellipse 70% 50% at 50% 100%, rgba(191,160,106,0.07) 0%, transparent 70%)",
          }}
        />
        {/* Grain overlay */}
        <div
          className="absolute inset-0 pointer-events-none opacity-[0.20]"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.75' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='1'/%3E%3C/svg%3E")`,
            backgroundSize: "200px",
          }}
        />
        <div className="relative z-10 max-w-[1200px] mx-auto px-6 lg:px-10 text-center">
          <SectionReveal>
            <p className="font-dm text-[11px] tracking-[0.3em] uppercase text-[#BFA06A] mb-6">
              Get In Touch
            </p>
            {/* Thin gold divider */}
            <div className="w-10 h-px bg-[#BFA06A] mx-auto mb-8" />
            <h2
              className="font-cormorant font-bold text-white leading-tight mb-4 max-w-3xl mx-auto"
              style={{ fontSize: "clamp(52px, 7vw, 88px)" }}
            >
              Ready to make Urban Nest your home?
            </h2>
            <p className="font-cormorant italic text-white/35 mb-8" style={{ fontSize: "22px" }}>
              ready when you are.
            </p>
            <p className="font-dm text-base text-white/45 max-w-lg mx-auto mb-8" style={{ fontWeight: 300 }}>
              Rooms fill up fast. Message us today to check availability and
              schedule a visit.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-4 mb-10 text-[#7A6E63] font-dm text-xs tracking-wider">
              <span>4.4★ Google Rating</span>
              <span className="w-1 h-1 rounded-full bg-[#2C2820]" />
              <span>Ladies-only property</span>
              <span className="w-1 h-1 rounded-full bg-[#2C2820]" />
              <span>5 min from EON IT Park</span>
            </div>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <a
                href={WA_LINK}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 bg-[#BFA06A] hover:bg-[#D4B88A] text-[#1A1714] font-dm font-medium px-8 py-4 transition-all duration-200 hover:shadow-[0_8px_24px_rgba(191,160,106,0.25)] active:scale-95"
              >
                <MessageCircle size={18} />
                Enquire on WhatsApp
              </a>
              <a
                href="tel:08007799365"
                className="flex items-center gap-2 border border-[#2C2820] hover:border-[#BFA06A] text-white/60 hover:text-white font-dm px-8 py-4 transition-all duration-200"
              >
                <Phone size={18} />
                Call 080077 99365
              </a>
            </div>
          </SectionReveal>
        </div>
      </section>
    </>
  );
}
