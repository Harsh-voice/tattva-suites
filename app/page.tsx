import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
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
import HotelServicesSection from "@/components/home/HotelServicesSection";
import TrustBar from "@/components/TrustBar";
import SectionReveal from "@/components/SectionReveal";
import RoomCard from "@/components/RoomCard";
import { rooms } from "@/data/rooms";

export const metadata: Metadata = {
  title: "Urban Nest — Boutique Hotel & Serviced Apartments, Kharadi Pune",
  description:
    "Urban Nest is a boutique hotel and serviced apartments in Kharadi, Pune. 5 minutes from EON IT Park. Daily housekeeping, room service, 24-hour reception. From Rs. 2,800 per night.",
  keywords: [
    "boutique hotel Kharadi Pune",
    "service apartments Kharadi",
    "hotel near Kharadi IT park",
    "short stay apartments Pune",
    "corporate stay Kharadi",
    "premium hotel Mundwa road",
  ],
};

const WA_LINK =
  "https://wa.me/918007799365?text=Hi%2C%20I%20would%20like%20to%20book%20a%20room%20at%20Urban%20Nest.";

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
  { num: "01", name: "EON IT Park", dist: "2.1 km — 5 min" },
  { num: "02", name: "World Trade Centre", dist: "2.4 km — 6 min" },
  { num: "03", name: "Shell Petrol Pump", dist: "0.1 km — 1 min walk" },
  { num: "04", name: "D-Mart", dist: "under 1 km — 3 min" },
  { num: "05", name: "Columbia Asia Hospital", dist: "1.8 km — 5 min" },
  { num: "06", name: "Pune Airport", dist: "4.2 km — 12 min" },
];

const GALLERY_IMAGES = [
  {
    label: "Signature King Room",
    src: "https://images.unsplash.com/photo-1616594039964-ae9021a400a0?auto=format&fit=crop&w=1200&q=80",
  },
  {
    label: "Deluxe Balcony Room",
    src: "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?auto=format&fit=crop&w=800&q=80",
  },
  {
    label: "Suite Kitchen",
    src: "https://images.unsplash.com/photo-1484154218962-a197022b5858?auto=format&fit=crop&w=800&q=80",
  },
  {
    label: "Premier Suite",
    src: "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?auto=format&fit=crop&w=1400&q=80",
  },
];

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <TrustBar />

      {/* About Teaser */}
      <section className="py-24 lg:py-36 bg-[#FAF8F4] overflow-hidden">
        <div className="max-w-[1200px] mx-auto px-6 lg:px-10">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <SectionReveal direction="left">
              <div className="relative">
                <div className="aspect-[4/3] overflow-hidden relative">
                  <Image
                    src="https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&w=900&q=85"
                    alt="Urban Nest suite interior"
                    fill
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-cover"
                  />
                  <div className="absolute inset-0 bg-black/40" />
                  <div
                    className="absolute left-0 top-0 bottom-0 flex items-center justify-center"
                    style={{ width: "36px" }}
                  >
                    <span
                      className="font-ui text-[#BFA06A] tracking-[0.22em] uppercase select-none"
                      style={{
                        fontSize: "8px",
                        fontWeight: 400,
                        writingMode: "vertical-rl",
                        transform: "rotate(180deg)",
                        whiteSpace: "nowrap",
                      }}
                    >
                      WHERE KHARADI WORKS, WE STAY
                    </span>
                  </div>
                  <div className="absolute bottom-0 left-0 right-0 p-10 ml-6">
                    <p className="font-ui text-[10px] tracking-[0.2em] uppercase text-[#BFA06A] mb-2">
                      Established 2024
                    </p>
                    <p className="font-display text-2xl text-white font-normal leading-snug" style={{ letterSpacing: "0.04em" }}>
                      One address —
                      <br />
                      Kharadi, fully serviced.
                    </p>
                  </div>
                </div>
                <div className="absolute -bottom-4 -right-4 w-20 h-20 border-r-2 border-b-2 border-[#BFA06A]/50" />
              </div>
            </SectionReveal>

            <SectionReveal direction="right" delay={0.15}>
              <div>
                <p
                  className="font-ui uppercase text-[#BFA06A] mb-5"
                  style={{ fontSize: "11px", fontWeight: 300, letterSpacing: "0.22em" }}
                >
                  About Urban Nest
                </p>
                <h2
                  className="font-display font-normal text-[#1A1714] leading-tight mb-6"
                  style={{ fontSize: "clamp(36px, 4vw, 52px)", letterSpacing: "0.06em" }}
                >
                  A hotel that functions like a home.
                </h2>
                <p className="font-body text-[#7A6E63] leading-relaxed mb-8">
                  Urban Nest exists at the intersection of hotel service and residential comfort.
                  We are a boutique property in the Kharadi business corridor —
                  designed for corporate travelers and working professionals who
                  want daily housekeeping, room service, and a private space that
                  feels like theirs. Five minutes from EON IT Park. Fully staffed.
                  No compromises.
                </p>
                <Link
                  href="/about"
                  className="inline-flex items-center gap-2 font-ui text-[12px] font-medium uppercase tracking-[0.15em] text-[#1A1714] border-b border-[#1A1714] pb-0.5 hover:text-[#BFA06A] hover:border-[#BFA06A] transition-colors group"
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

      {/* Rooms */}
      <section className="py-24 lg:py-36 bg-[#F5EFE6]">
        <div className="max-w-[1200px] mx-auto px-6 lg:px-10">
          <SectionReveal>
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-14">
              <div>
                <p
                  className="font-ui uppercase text-[#BFA06A] mb-2"
                  style={{ fontSize: "10px", fontWeight: 300, letterSpacing: "0.3em" }}
                >
                  04 Room Types
                </p>
                <h2
                  className="font-display font-normal text-[#1A1714] leading-tight"
                  style={{ fontSize: "clamp(48px, 6vw, 72px)", letterSpacing: "0.06em" }}
                >
                  Four rooms.
                  <br />
                  One standard.
                </h2>
              </div>
              <Link
                href="/rooms"
                className="inline-flex items-center gap-2 font-ui text-[12px] uppercase tracking-[0.15em] text-[#7A6E63] hover:text-[#1A1714] transition-colors whitespace-nowrap group"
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
              <p className="font-body text-[#7A6E63]" style={{ fontSize: "14px", fontStyle: "italic" }}>
                4.4 out of 5 on Google — Kharadi, Pune
              </p>
              <a
                href={WA_LINK}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 bg-[#BFA06A] hover:bg-[#D4B88A] text-[#1A1714] font-ui text-[11px] uppercase tracking-[0.18em] font-medium px-6 py-3 transition-all duration-200"
              >
                Check Availability
              </a>
            </div>
          </SectionReveal>
        </div>
      </section>

      {/* Hotel Services */}
      <HotelServicesSection />

      {/* Location Advantage */}
      <section className="py-24 lg:py-36 bg-[#FAF8F4]">
        <div className="max-w-[1200px] mx-auto px-6 lg:px-10">
          <div
            className="mb-16 lg:mb-20"
            style={{ height: "1px", background: "rgba(191,160,106,0.25)" }}
          />

          <div className="grid lg:grid-cols-[1fr_1px_1fr] gap-0 lg:gap-16 items-start">
            <div className="lg:pr-16">
              <SectionReveal>
                <p
                  className="font-ui uppercase text-[#BFA06A] mb-4"
                  style={{ fontSize: "11px", fontWeight: 300, letterSpacing: "0.22em" }}
                >
                  Location
                </p>
                <h2
                  className="font-display font-normal text-[#1A1714] leading-tight mb-10"
                  style={{ fontSize: "clamp(36px, 4vw, 52px)", letterSpacing: "0.06em" }}
                >
                  5 minutes from Pune&apos;s largest IT park.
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
                        className="font-display text-[#BFA06A] leading-none mb-1"
                        style={{ fontSize: "68px", fontWeight: 400, letterSpacing: "0.04em" }}
                      >
                        {value}
                        <span
                          className="font-display text-[#BFA06A]"
                          style={{ fontSize: "18px", fontWeight: 400, marginLeft: "4px" }}
                        >
                          {unit}
                        </span>
                      </p>
                      <p
                        className="font-ui uppercase text-[#7A6E63]"
                        style={{ fontSize: "11px", letterSpacing: "0.15em" }}
                      >
                        {label}
                      </p>
                    </div>
                  </SectionReveal>
                ))}
              </div>
            </div>

            <div className="hidden lg:block w-px h-full bg-[#E8DDD0] self-stretch" />

            <div className="mt-12 lg:mt-0 lg:pl-16">
              <SectionReveal delay={0.2}>
                <p
                  className="font-ui uppercase text-[#BFA06A] mb-6"
                  style={{ fontSize: "11px", fontWeight: 300, letterSpacing: "0.22em" }}
                >
                  Nearby landmarks
                </p>
                <ul>
                  {LANDMARKS.map(({ num, name, dist }) => (
                    <li
                      key={num}
                      className="flex items-center gap-5 py-4 border-b border-[#F0E8DE] last:border-0"
                    >
                      <span className="font-ui text-[11px] text-[#BFA06A] tracking-wider w-6 shrink-0">
                        {num}
                      </span>
                      <div className="flex-1 min-w-0">
                        <p className="font-ui text-sm font-medium text-[#2C2820] tracking-[0.08em]">
                          {name}
                        </p>
                        <p className="font-body text-[12px] text-[#7A6E63]" style={{ fontStyle: "italic" }}>{dist}</p>
                      </div>
                      <MapPin size={13} className="text-[#BFA06A]/60 shrink-0" />
                    </li>
                  ))}
                </ul>
                <Link
                  href="/location"
                  className="inline-flex items-center gap-2 font-ui text-[12px] font-medium uppercase tracking-[0.15em] text-[#1A1714] border-b border-[#1A1714] pb-0.5 hover:text-[#BFA06A] hover:border-[#BFA06A] transition-colors group mt-7"
                >
                  Full directions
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

      {/* Amenities Strip */}
      <section className="py-20 bg-[#1A1714] border-y border-[#2C2820]">
        <div className="max-w-[1200px] mx-auto px-6 lg:px-10">
          <SectionReveal>
            <p
              className="font-ui uppercase text-[#BFA06A] text-center mb-12"
              style={{ fontSize: "10px", fontWeight: 300, letterSpacing: "0.3em" }}
            >
              Every room includes
            </p>
          </SectionReveal>
          <div className="grid grid-cols-4 lg:grid-cols-8 gap-6 lg:gap-10">
            {AMENITY_STRIP.map(({ label, Icon }, i) => (
              <SectionReveal key={label} delay={i * 0.06}>
                <div className="flex flex-col items-center gap-3.5 group cursor-default">
                  <div className="w-14 h-14 border border-[#2C2820] flex items-center justify-center transition-all duration-300 group-hover:border-[#BFA06A]">
                    <Icon
                      size={20}
                      strokeWidth={1.5}
                      className="text-[#7A6E63] group-hover:text-[#BFA06A] transition-colors duration-300"
                    />
                  </div>
                  <span className="font-ui text-[11px] text-[#7A6E63] text-center leading-tight tracking-[0.1em]">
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
                className="font-ui text-[11px] tracking-[0.18em] uppercase text-[#BFA06A] hover:text-[#D4B88A] transition-colors"
              >
                Full amenities list
              </Link>
            </div>
          </SectionReveal>
        </div>
      </section>

      {/* Gallery Teaser */}
      <section className="py-24 lg:py-36 bg-[#FAF8F4]">
        <div className="max-w-[1200px] mx-auto px-6 lg:px-10">
          <SectionReveal>
            <div className="flex items-end justify-between mb-10">
              <div>
                <p
                  className="font-ui uppercase text-[#BFA06A] mb-3"
                  style={{ fontSize: "11px", fontWeight: 300, letterSpacing: "0.22em" }}
                >
                  Gallery
                </p>
                <h2
                  className="font-display font-normal text-[#1A1714]"
                  style={{ fontSize: "clamp(36px, 4vw, 52px)", letterSpacing: "0.06em" }}
                >
                  See the space.
                </h2>
              </div>
              <Link
                href="/gallery"
                className="hidden sm:inline-flex items-center gap-2 font-ui text-[12px] uppercase tracking-[0.15em] text-[#7A6E63] hover:text-[#1A1714] transition-colors group"
              >
                Full gallery
                <ArrowRight
                  size={14}
                  className="group-hover:translate-x-1 transition-transform"
                />
              </Link>
            </div>
          </SectionReveal>

          <div className="grid grid-cols-2 lg:grid-cols-3 gap-3" style={{ gridAutoRows: "240px" }}>
            <SectionReveal delay={0}>
              <div className="group overflow-hidden relative cursor-pointer col-span-1 lg:col-span-2 row-span-2" style={{ height: "100%" }}>
                <Image
                  src={GALLERY_IMAGES[0].src}
                  alt={GALLERY_IMAGES[0].label}
                  fill
                  sizes="(max-width: 1024px) 50vw, 66vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-[1.02]"
                />
                <div className="absolute inset-0 flex items-end p-7 opacity-0 group-hover:opacity-100 bg-gradient-to-t from-black/60 to-transparent transition-opacity duration-300">
                  <span className="font-ui text-sm text-white tracking-[0.15em] uppercase">{GALLERY_IMAGES[0].label}</span>
                </div>
              </div>
            </SectionReveal>
            <SectionReveal delay={0.1}>
              <div className="group overflow-hidden relative cursor-pointer" style={{ height: "100%" }}>
                <Image
                  src={GALLERY_IMAGES[1].src}
                  alt={GALLERY_IMAGES[1].label}
                  fill
                  sizes="(max-width: 1024px) 50vw, 33vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-[1.02]"
                />
                <div className="absolute inset-0 flex items-end p-5 opacity-0 group-hover:opacity-100 bg-gradient-to-t from-black/60 to-transparent transition-opacity duration-300">
                  <span className="font-ui text-sm text-white tracking-[0.15em] uppercase">{GALLERY_IMAGES[1].label}</span>
                </div>
              </div>
            </SectionReveal>
            <SectionReveal delay={0.15}>
              <div className="group overflow-hidden relative cursor-pointer" style={{ height: "100%" }}>
                <Image
                  src={GALLERY_IMAGES[2].src}
                  alt={GALLERY_IMAGES[2].label}
                  fill
                  sizes="(max-width: 1024px) 50vw, 33vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-[1.02]"
                />
                <div className="absolute inset-0 flex items-end p-5 opacity-0 group-hover:opacity-100 bg-gradient-to-t from-black/60 to-transparent transition-opacity duration-300">
                  <span className="font-ui text-sm text-white tracking-[0.15em] uppercase">{GALLERY_IMAGES[2].label}</span>
                </div>
              </div>
            </SectionReveal>
            <SectionReveal delay={0.2}>
              <div className="group overflow-hidden relative cursor-pointer col-span-2 lg:col-span-3" style={{ height: "100%" }}>
                <Image
                  src={GALLERY_IMAGES[3].src}
                  alt={GALLERY_IMAGES[3].label}
                  fill
                  sizes="100vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-[1.02]"
                />
                <div className="absolute inset-0 flex items-end p-7 opacity-0 group-hover:opacity-100 bg-gradient-to-t from-black/60 to-transparent transition-opacity duration-300">
                  <span className="font-ui text-sm text-white tracking-[0.15em] uppercase">{GALLERY_IMAGES[3].label}</span>
                </div>
              </div>
            </SectionReveal>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-28 lg:py-40 relative overflow-hidden" style={{
        background: "linear-gradient(135deg, #1A1714 0%, #201C17 50%, #1A1410 100%)",
      }}>
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              "radial-gradient(ellipse 70% 50% at 50% 100%, rgba(191,160,106,0.07) 0%, transparent 70%)",
          }}
        />
        <div className="relative z-10 max-w-[1200px] mx-auto px-6 lg:px-10 text-center">
          <SectionReveal>
            <p
              className="font-ui uppercase text-[#BFA06A] mb-6"
              style={{ fontSize: "11px", fontWeight: 300, letterSpacing: "0.3em" }}
            >
              Reserve Your Stay
            </p>
            <div className="w-10 h-px bg-[#BFA06A] mx-auto mb-8" />
            <h2
              className="font-display font-normal text-white leading-tight mb-4 max-w-3xl mx-auto"
              style={{ fontSize: "clamp(52px, 7vw, 88px)", letterSpacing: "0.06em" }}
            >
              Ready to check in?
            </h2>
            <p className="font-body text-white/35 mb-8" style={{ fontSize: "22px", fontStyle: "italic" }}>
              Rooms are available now.
            </p>
            <p className="font-body text-white/45 max-w-lg mx-auto mb-8">
              Short stays and monthly corporate packages available.
              Contact us to confirm availability and rates.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-4 mb-10 text-[#7A6E63] font-ui text-[11px] tracking-[0.15em] uppercase">
              <span>4.4 out of 5 on Google</span>
              <span className="w-1 h-1 rounded-full bg-[#2C2820]" />
              <span>Boutique hotel</span>
              <span className="w-1 h-1 rounded-full bg-[#2C2820]" />
              <span>5 min from EON IT Park</span>
            </div>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <a
                href={WA_LINK}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 bg-[#BFA06A] hover:bg-[#D4B88A] text-[#1A1714] font-ui font-medium uppercase tracking-[0.18em] text-[11px] px-8 py-4 transition-all duration-200 hover:shadow-[0_8px_24px_rgba(191,160,106,0.25)] active:scale-95"
              >
                <MessageCircle size={18} />
                Book on WhatsApp
              </a>
              <a
                href="tel:08007799365"
                className="flex items-center gap-2 border border-[#2C2820] hover:border-[#BFA06A] text-white/60 hover:text-white font-ui uppercase tracking-[0.15em] text-[11px] px-8 py-4 transition-all duration-200"
              >
                <Phone size={18} />
                080077 99365
              </a>
            </div>
          </SectionReveal>
        </div>
      </section>
    </>
  );
}
