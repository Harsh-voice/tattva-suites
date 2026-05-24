import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, MessageCircle, Phone, CheckCircle2, ArrowRight } from "lucide-react";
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
    description: `${room.shortDesc} | Urban Nest Premium Ladies PG, Kharadi Pune. ${room.units} units available.`,
  };
}

const WA_LINK =
  "https://wa.me/918007799365?text=Hi%2C%20I'm%20interested%20in%20a%20room%20at%20Urban%20Nest";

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
        <div className="max-w-[1200px] mx-auto px-6 lg:px-10 py-4 flex items-center gap-2 font-dm text-sm text-[#7A6E63]">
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
            {/* Left — image + gallery */}
            <div>
              <div
                className={`aspect-[16/9] bg-gradient-to-br ${bg} relative overflow-hidden mb-4`}
              >
                <span
                  className={`absolute top-4 left-4 font-dm text-[11px] font-medium tracking-[0.12em] uppercase px-3 py-1 ${BADGE_STYLES[room.badgeVariant]}`}
                >
                  {room.badge}
                </span>
                <div className="absolute inset-0 flex items-center justify-center">
                  <span className="font-cormorant text-[120px] text-white/[0.04] font-bold select-none leading-none">
                    {room.heroPlaceholder.toUpperCase()}
                  </span>
                </div>
                <div className="absolute bottom-4 right-4">
                  <span className="font-dm text-[10px] text-white/30 tracking-widest uppercase">
                    Photo coming soon
                  </span>
                </div>
              </div>

              {/* Mini gallery row */}
              <div className="grid grid-cols-4 gap-2">
                {[0, 1, 2, 3].map((i) => (
                  <div
                    key={i}
                    className={`aspect-square bg-gradient-to-br ${bg} opacity-${60 + i * 10}`}
                  />
                ))}
              </div>
            </div>

            {/* Right — room details */}
            <div className="lg:sticky lg:top-28">
              <p className="font-dm text-[11px] tracking-[0.2em] uppercase text-[#BFA06A] mb-3">
                {room.units} units available
              </p>
              <h1 className="font-cormorant text-4xl lg:text-5xl font-bold text-[#1A1714] leading-tight mb-2">
                {room.name}
              </h1>
              <p className="font-dm text-[#7A6E63] italic mb-6">{room.tagline}</p>

              <div className="space-y-3 mb-8">
                {room.highlights.map((h) => (
                  <div key={h} className="flex items-start gap-3">
                    <CheckCircle2
                      size={15}
                      className="text-[#BFA06A] mt-0.5 shrink-0"
                      strokeWidth={1.5}
                    />
                    <span className="font-dm text-sm text-[#2C2820]">{h}</span>
                  </div>
                ))}
              </div>

              <div className="space-y-3 pt-6 border-t border-[#F0E8DE]">
                <a
                  href={`${WA_LINK}%20-%20${encodeURIComponent(room.name)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 w-full bg-[#BFA06A] hover:bg-[#D4B88A] text-[#1A1714] font-dm font-medium py-4 transition-all duration-200"
                >
                  <MessageCircle size={17} />
                  Enquire on WhatsApp
                </a>
                <a
                  href="tel:08007799365"
                  className="flex items-center justify-center gap-2 w-full border border-[#1A1714] text-[#1A1714] hover:bg-[#1A1714] hover:text-white font-dm py-4 transition-all duration-200"
                >
                  <Phone size={17} />
                  Call 080077 99365
                </a>
              </div>

              <p className="font-dm text-xs text-[#7A6E63] text-center mt-4">
                4.4★ Google · Ladies-only · 5 min from EON IT Park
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
              <p className="font-dm text-[11px] tracking-[0.2em] uppercase text-[#BFA06A] mb-4">
                About This Room
              </p>
              <h2 className="font-cormorant text-3xl font-bold text-[#1A1714] mb-5">
                {room.name}
              </h2>
              <p className="font-dm text-[#7A6E63] leading-relaxed text-[15px]">
                {room.description}
              </p>
            </SectionReveal>

            <SectionReveal delay={0.15}>
              <p className="font-dm text-[11px] tracking-[0.2em] uppercase text-[#BFA06A] mb-4">
                What&apos;s Included
              </p>
              <ul className="space-y-3">
                {room.features.map((f) => (
                  <li key={f} className="flex items-start gap-3">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#BFA06A] mt-2 shrink-0" />
                    <span className="font-dm text-sm text-[#2C2820]">{f}</span>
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
                <p className="font-dm text-[11px] tracking-[0.2em] uppercase text-[#BFA06A] mb-3">
                  Explore More
                </p>
                <h2 className="font-cormorant text-3xl font-bold text-[#1A1714]">
                  Other rooms at Urban Nest
                </h2>
              </div>
              <Link
                href="/rooms"
                className="hidden sm:inline-flex items-center gap-2 font-dm text-sm text-[#7A6E63] hover:text-[#1A1714] transition-colors group"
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
