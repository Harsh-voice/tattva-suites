import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, MessageCircle, Phone, ArrowRight } from "lucide-react";
import SectionReveal from "@/components/SectionReveal";
import TrustBar from "@/components/TrustBar";
import RoomCard from "@/components/RoomCard";
import { rooms } from "@/data/rooms";

type Props = { params: { slug: string } };

export async function generateStaticParams() {
  return rooms.map((r) => ({ slug: r.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const room = rooms.find((r) => r.slug === params.slug);
  if (!room) return {};
  return {
    title: `${room.name} — Urban Nest Kharadi`,
    description: `${room.shortDesc} | Urban Nest Boutique Hotel, Kharadi Pune. From ${room.priceNight} per night.`,
    keywords: [
      "boutique hotel Kharadi Pune",
      "service apartments Kharadi",
      `${room.name} Kharadi`,
      "corporate stay Kharadi",
    ],
  };
}

const WA_LINK =
  "https://wa.me/918007799365?text=Hi%2C%20I%20would%20like%20to%20book%20a%20room%20at%20Urban%20Nest.";

const PLACEHOLDER_BG = [
  "from-[#2C2820] to-[#1A1714]",
  "from-[#1A1714] to-[#2C2820]",
  "from-[#3D352C] to-[#2C2820]",
  "from-[#2C2820] to-[#3D352C]",
];

const BADGE_STYLES: Record<"gold" | "cream" | "dark", string> = {
  gold: "bg-[#BFA06A] text-[#1A1714]",
  cream: "bg-[#F5EFE6] text-[#7A6E63] border border-[#E8DDD0]",
  dark: "bg-[#1A1714] text-[#D4B88A]",
};

export default function RoomDetailPage({ params }: Props) {
  const room = rooms.find((r) => r.slug === params.slug);
  if (!room) notFound();

  const roomIndex = rooms.findIndex((r) => r.slug === params.slug);
  const bg = PLACEHOLDER_BG[roomIndex % PLACEHOLDER_BG.length];
  const relatedRooms = rooms.filter((r) => r.slug !== room.slug).slice(0, 3);

  return (
    <>
      {/* Breadcrumb */}
      <div className="bg-[#FAF8F4] border-b border-[#F0E8DE] pt-24">
        <div className="max-w-[1200px] mx-auto px-6 lg:px-10 py-4 flex items-center gap-2 font-ui text-sm text-[#7A6E63] tracking-[0.08em]">
          <Link href="/rooms" className="hover:text-[#BFA06A] transition-colors flex items-center gap-1.5">
            <ArrowLeft size={14} />
            All Rooms
          </Link>
          <span className="text-[#D4C8BE]">/</span>
          <span className="text-[#2C2820]">{room.name}</span>
        </div>
      </div>

      {/* Room Hero */}
      <section className="bg-[#FAF8F4]">
        <div className="max-w-[1200px] mx-auto px-6 lg:px-10 py-12 lg:py-16">
          <div className="grid lg:grid-cols-[1fr_360px] gap-10 lg:gap-16 items-start">
            {/* Left — image */}
            <div>
              <div
                className={`aspect-[16/9] bg-gradient-to-br ${bg} relative overflow-hidden mb-4`}
              >
                <span
                  className={`absolute top-4 left-4 font-ui text-[11px] font-medium tracking-[0.12em] uppercase px-3 py-1 ${BADGE_STYLES[room.badgeVariant]}`}
                >
                  {room.badge}
                </span>
                <div className="absolute inset-0 flex items-center justify-center">
                  <span className="font-display text-white/[0.04] font-normal select-none leading-none" style={{ fontSize: "120px", letterSpacing: "0.04em" }}>
                    {room.heroPlaceholder.toUpperCase()}
                  </span>
                </div>
                <div className="absolute bottom-4 right-4">
                  <span className="font-ui text-[10px] text-white/30 tracking-widest uppercase">
                    Photo coming soon
                  </span>
                </div>
              </div>

              <div className="grid grid-cols-4 gap-2">
                {[0, 1, 2, 3].map((i) => (
                  <div
                    key={i}
                    className={`aspect-square bg-gradient-to-br ${bg} opacity-${60 + i * 10}`}
                  />
                ))}
              </div>
            </div>

            {/* Right — details */}
            <div className="lg:sticky lg:top-28">
              <p
                className="font-ui uppercase text-[#BFA06A] mb-3"
                style={{ fontSize: "11px", fontWeight: 300, letterSpacing: "0.2em" }}
              >
                Urban Nest · Kharadi, Pune
              </p>
              <h1
                className="font-display font-normal text-[#1A1714] leading-tight mb-2"
                style={{ fontSize: "clamp(32px, 4vw, 48px)", letterSpacing: "0.04em" }}
              >
                {room.name}
              </h1>
              <p className="font-body text-[#7A6E63] mb-4" style={{ fontStyle: "italic" }}>{room.tagline}</p>

              {/* Pricing */}
              <div className="mb-6 pb-6 border-b border-[#F0E8DE]">
                <p className="font-body text-[#1A1714]" style={{ fontSize: "17px", fontWeight: 400 }}>
                  From {room.priceNight} / night
                </p>
                <p
                  className="font-ui uppercase text-[#7A6E63] mt-1"
                  style={{ fontSize: "11px", fontWeight: 300, letterSpacing: "0.18em" }}
                >
                  Monthly from {room.priceMonthly}
                </p>
              </div>

              <div className="space-y-3 mb-8">
                {room.highlights.map((h) => (
                  <div key={h} className="flex items-start gap-3">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#BFA06A] mt-2 shrink-0" />
                    <span className="font-body text-sm text-[#2C2820]">{h}</span>
                  </div>
                ))}
              </div>

              <div className="space-y-3 pt-6 border-t border-[#F0E8DE]">
                <a
                  href={`${WA_LINK}%20-%20${encodeURIComponent(room.name)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 w-full bg-[#BFA06A] hover:bg-[#D4B88A] text-[#1A1714] font-ui font-medium uppercase tracking-[0.18em] text-[11px] py-4 transition-all duration-200"
                >
                  <MessageCircle size={17} />
                  Book on WhatsApp
                </a>
                <a
                  href="tel:08007799365"
                  className="flex items-center justify-center gap-2 w-full border border-[#1A1714] text-[#1A1714] hover:bg-[#1A1714] hover:text-white font-ui uppercase tracking-[0.15em] text-[11px] py-4 transition-all duration-200"
                >
                  <Phone size={17} />
                  Call 080077 99365
                </a>
              </div>

              <p className="font-body text-xs text-[#7A6E63] text-center mt-4" style={{ fontStyle: "italic" }}>
                4.4 out of 5 on Google — 5 min from EON IT Park
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Description + Features */}
      <section className="py-20 bg-[#F5EFE6]">
        <div className="max-w-[1200px] mx-auto px-6 lg:px-10">
          <div className="grid lg:grid-cols-2 gap-16">
            <SectionReveal>
              <p
                className="font-ui uppercase text-[#BFA06A] mb-4"
                style={{ fontSize: "11px", fontWeight: 300, letterSpacing: "0.22em" }}
              >
                About This Room
              </p>
              <h2
                className="font-display font-normal text-[#1A1714] mb-5"
                style={{ fontSize: "clamp(28px, 3vw, 36px)", letterSpacing: "0.06em" }}
              >
                {room.name}
              </h2>
              <p className="font-body text-[#7A6E63] leading-relaxed" style={{ fontSize: "15px" }}>
                {room.description}
              </p>
            </SectionReveal>

            <SectionReveal delay={0.15}>
              <p
                className="font-ui uppercase text-[#BFA06A] mb-4"
                style={{ fontSize: "11px", fontWeight: 300, letterSpacing: "0.22em" }}
              >
                What is Included
              </p>
              <ul className="space-y-3">
                {room.features.map((f) => (
                  <li key={f} className="flex items-start gap-3">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#BFA06A] mt-2 shrink-0" />
                    <span className="font-body text-sm text-[#2C2820]">{f}</span>
                  </li>
                ))}
              </ul>
            </SectionReveal>
          </div>
        </div>
      </section>

      <TrustBar />

      {/* Other Rooms */}
      <section className="py-24 bg-[#FAF8F4]">
        <div className="max-w-[1200px] mx-auto px-6 lg:px-10">
          <SectionReveal>
            <div className="flex items-end justify-between mb-10">
              <div>
                <p
                  className="font-ui uppercase text-[#BFA06A] mb-3"
                  style={{ fontSize: "11px", fontWeight: 300, letterSpacing: "0.22em" }}
                >
                  Explore More
                </p>
                <h2
                  className="font-display font-normal text-[#1A1714]"
                  style={{ fontSize: "clamp(28px, 3vw, 36px)", letterSpacing: "0.06em" }}
                >
                  Other rooms at Urban Nest
                </h2>
              </div>
              <Link
                href="/rooms"
                className="hidden sm:inline-flex items-center gap-2 font-ui text-sm text-[#7A6E63] hover:text-[#1A1714] transition-colors group tracking-[0.08em]"
              >
                All rooms
                <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>
          </SectionReveal>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
            {relatedRooms.map((r, i) => (
              <SectionReveal key={r.slug} delay={i * 0.1}>
                <RoomCard room={r} index={rooms.findIndex((x) => x.slug === r.slug)} />
              </SectionReveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
