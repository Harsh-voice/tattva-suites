import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, MessageCircle, CheckCircle2 } from "lucide-react";
import TrustBar from "@/components/TrustBar";
import SectionReveal from "@/components/SectionReveal";
import RoomCard from "@/components/RoomCard";
import { rooms } from "@/data/rooms";

export const metadata: Metadata = {
  title: "All Rooms",
  description:
    "Explore Urban Nest's 4 room types — 3 BHK Suite, 2 BHK Suite, King Room with Balcony, and Deluxe Room with Balcony. Premium ladies PG in Kharadi, Pune.",
};

const WA_LINK =
  "https://wa.me/918007799365?text=Hi%2C%20I'm%20interested%20in%20a%20room%20at%20Urban%20Nest";

const FAQ = [
  {
    q: "Are all rooms ladies-only?",
    a: "Yes. Urban Nest is an exclusively ladies-only property — by design and by policy. No exceptions.",
  },
  {
    q: "What is included in the rent?",
    a: "Split AC, high-speed Wi-Fi, housekeeping 6 days a week, power backup, and 24-hour CCTV security. No hidden charges.",
  },
  {
    q: "Can I see the room before committing?",
    a: "Absolutely. WhatsApp us and we'll schedule a room tour at your convenience — including virtual video tours for outstation applicants.",
  },
  {
    q: "What is the minimum lease period?",
    a: "Minimum 3 months. Monthly billing with 1-month notice for exit. No sudden lockouts or arbitrary deductions.",
  },
  {
    q: "Is food or meals provided?",
    a: "Suites (3 BHK and 2 BHK) include a fully equipped kitchen for self-cooking. We don't operate a mess, which means you're never locked into a subscription you don't use.",
  },
  {
    q: "How close are you to EON IT Park?",
    a: "2.1 km — approximately 5 minutes by car or 2-wheeler. The Shell Petrol Pump on Mundwa-Kharadi Road is directly beside us.",
  },
];

export default function RoomsPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative pt-40 pb-24 bg-[#1A1714] overflow-hidden">
        <div
          className="absolute inset-0 pointer-events-none opacity-30"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)' opacity='1'/%3E%3C/svg%3E")`,
            backgroundSize: "256px",
          }}
        />
        <div className="relative z-10 max-w-[1200px] mx-auto px-6 lg:px-10">
          <div className="grid lg:grid-cols-2 gap-10 items-end">
            <div>
              <p className="font-dm text-[11px] tracking-[0.28em] uppercase text-[#BFA06A] mb-6">
                Accommodation
              </p>
              <h1 className="font-cormorant text-5xl lg:text-7xl font-bold text-white leading-[0.92]">
                Four rooms.
                <br />
                <em className="text-[#BFA06A] not-italic">One standard.</em>
              </h1>
            </div>
            <div className="lg:text-right">
              <p className="font-dm text-base text-white/45 max-w-md ml-auto">
                From a private Deluxe room with balcony to a full 3 BHK suite —
                every option is furnished, secured, and 5 minutes from EON IT
                Park.
              </p>
            </div>
          </div>
        </div>
      </section>

      <TrustBar />

      {/* Room Cards */}
      <section className="py-24 lg:py-32 bg-[#FAF8F4]">
        <div className="max-w-[1200px] mx-auto px-6 lg:px-10">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
            {rooms.map((room, i) => (
              <SectionReveal key={room.slug} delay={i * 0.1}>
                <RoomCard room={room} index={i} />
              </SectionReveal>
            ))}
          </div>

          <SectionReveal delay={0.4}>
            <div className="bg-[#F5EFE6] border border-[#E8DDD0] p-8 lg:p-10 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
              <div>
                <p className="font-cormorant text-2xl font-bold text-[#1A1714] mb-1">
                  Not sure which room fits?
                </p>
                <p className="font-dm text-sm text-[#7A6E63]">
                  WhatsApp us and we&apos;ll recommend the best fit based on your
                  budget, schedule, and preferences.
                </p>
              </div>
              <a
                href={WA_LINK}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 bg-[#BFA06A] hover:bg-[#D4B88A] text-[#1A1714] font-dm font-medium px-6 py-3 transition-all duration-200 whitespace-nowrap shrink-0"
              >
                <MessageCircle size={16} />
                Get a Recommendation
              </a>
            </div>
          </SectionReveal>
        </div>
      </section>

      {/* Comparison table */}
      <section className="py-24 lg:py-32 bg-[#1A1714]">
        <div className="max-w-[1200px] mx-auto px-6 lg:px-10">
          <SectionReveal>
            <p className="font-dm text-[11px] tracking-[0.2em] uppercase text-[#BFA06A] mb-4">
              At a Glance
            </p>
            <h2 className="font-cormorant text-4xl lg:text-5xl font-bold text-white leading-tight mb-12">
              All rooms include these as standard.
            </h2>
          </SectionReveal>

          <div className="grid md:grid-cols-2 gap-px bg-[#2C2820]">
            {[
              "Private, lockable bedroom",
              "Premium mattress",
              "Wardrobe with mirror",
              "Study desk & chair",
              "Split AC",
              "High-speed Wi-Fi",
              "Housekeeping 6 days/week",
              "24-hour CCTV & smart door lock",
              "Power backup for essentials",
              "Ladies-only building",
            ].map((item, i) => (
              <SectionReveal key={item} delay={Math.floor(i / 2) * 0.08}>
                <div className="bg-[#1A1714] flex items-center gap-4 px-6 py-5">
                  <CheckCircle2
                    size={16}
                    strokeWidth={1.5}
                    className="text-[#BFA06A] shrink-0"
                  />
                  <span className="font-dm text-sm text-white/70">{item}</span>
                </div>
              </SectionReveal>
            ))}
          </div>

          <SectionReveal delay={0.3}>
            <p className="font-dm text-xs text-[#7A6E63] mt-6">
              Suites (3 BHK, 2 BHK) additionally include: equipped kitchen, living
              & dining area, dedicated router per flat.
            </p>
          </SectionReveal>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-24 lg:py-32 bg-[#FAF8F4]">
        <div className="max-w-[800px] mx-auto px-6 lg:px-10">
          <SectionReveal>
            <p className="font-dm text-[11px] tracking-[0.2em] uppercase text-[#BFA06A] mb-4">
              FAQ
            </p>
            <h2 className="font-cormorant text-4xl font-bold text-[#1A1714] mb-12">
              Questions about our rooms.
            </h2>
          </SectionReveal>

          <div className="space-y-0">
            {FAQ.map(({ q, a }, i) => (
              <SectionReveal key={q} delay={i * 0.08}>
                <div className="py-6 border-b border-[#F0E8DE] last:border-0">
                  <p className="font-cormorant text-xl font-bold text-[#1A1714] mb-2">
                    {q}
                  </p>
                  <p className="font-dm text-sm text-[#7A6E63] leading-relaxed">
                    {a}
                  </p>
                </div>
              </SectionReveal>
            ))}
          </div>

          <SectionReveal delay={0.5}>
            <div className="mt-12 text-center">
              <p className="font-dm text-sm text-[#7A6E63] mb-5">
                Have a question we didn&apos;t answer?
              </p>
              <a
                href={WA_LINK}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-[#BFA06A] hover:bg-[#D4B88A] text-[#1A1714] font-dm font-medium px-7 py-3.5 transition-all duration-200"
              >
                <MessageCircle size={16} />
                Ask on WhatsApp
              </a>
            </div>
          </SectionReveal>
        </div>
      </section>
    </>
  );
}
