import type { Metadata } from "next";
import { MessageCircle } from "lucide-react";
import TrustBar from "@/components/TrustBar";
import SectionReveal from "@/components/SectionReveal";
import RoomCard from "@/components/RoomCard";
import { rooms } from "@/data/rooms";

export const metadata: Metadata = {
  title: "Rooms & Suites",
  description:
    "Explore Urban Nest's 4 room types — Premier Suite, Executive Suite, Signature King Room, and Deluxe Balcony Room. Boutique hotel and serviced apartments in Kharadi, Pune. From Rs. 2,800 per night.",
  keywords: [
    "boutique hotel Kharadi Pune",
    "service apartments Kharadi",
    "hotel rooms near EON IT Park",
    "short stay apartments Pune",
    "corporate stay Kharadi",
  ],
};

const WA_LINK =
  "https://wa.me/918007799365?text=Hi%2C%20I%20would%20like%20to%20book%20a%20room%20at%20Urban%20Nest.";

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
              <p
                className="font-ui uppercase text-[#BFA06A] mb-6"
                style={{ fontSize: "11px", fontWeight: 300, letterSpacing: "0.28em" }}
              >
                Accommodation
              </p>
              <h1
                className="font-display font-normal text-white leading-[0.92]"
                style={{ fontSize: "clamp(52px, 8vw, 88px)", letterSpacing: "0.04em" }}
              >
                Four rooms.
                <br />
                <em style={{ color: "#BFA06A", fontStyle: "italic", fontFamily: "var(--font-body)" }}>One standard.</em>
              </h1>
            </div>
            <div className="lg:text-right">
              <p className="font-body text-white/45 max-w-md ml-auto">
                From a private Deluxe Balcony Room to a fully furnished Premier Suite —
                every option is serviced daily, staffed 24 hours, and 5 minutes from EON IT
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
                <p className="font-display text-2xl font-normal text-[#1A1714] mb-1" style={{ letterSpacing: "0.04em" }}>
                  Not sure which room fits?
                </p>
                <p className="font-body text-sm text-[#7A6E63]">
                  Contact us and we will recommend the best option based on your
                  stay duration, budget, and preferences.
                </p>
              </div>
              <a
                href={WA_LINK}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 bg-[#BFA06A] hover:bg-[#D4B88A] text-[#1A1714] font-ui font-medium uppercase tracking-[0.18em] text-[11px] px-6 py-3 transition-all duration-200 whitespace-nowrap shrink-0"
              >
                <MessageCircle size={16} />
                Get a Recommendation
              </a>
            </div>
          </SectionReveal>
        </div>
      </section>

      {/* What is included */}
      <section className="py-24 lg:py-32 bg-[#1A1714]">
        <div className="max-w-[1200px] mx-auto px-6 lg:px-10">
          <SectionReveal>
            <p
              className="font-ui uppercase text-[#BFA06A] mb-4"
              style={{ fontSize: "11px", fontWeight: 300, letterSpacing: "0.22em" }}
            >
              Standard Inclusions
            </p>
            <h2
              className="font-display font-normal text-white leading-tight mb-12"
              style={{ fontSize: "clamp(32px, 4vw, 48px)", letterSpacing: "0.06em" }}
            >
              All rooms include these as standard.
            </h2>
          </SectionReveal>

          <div className="grid md:grid-cols-2 gap-px bg-[#2C2820]">
            {[
              "Private, lockable room",
              "Premium mattress",
              "Wardrobe with mirror",
              "Study desk and chair",
              "Split AC",
              "High-speed Wi-Fi",
              "Daily housekeeping",
              "24-hour reception",
              "Room service 7am to 11pm",
              "24-hour CCTV and smart door lock",
              "Power backup",
              "In-room dining available",
            ].map((item, i) => (
              <SectionReveal key={item} delay={Math.floor(i / 2) * 0.08}>
                <div className="bg-[#1A1714] flex items-center gap-4 px-6 py-5">
                  <span className="w-1 h-1 rounded-full bg-[#BFA06A] shrink-0" />
                  <span className="font-body text-white/70" style={{ fontSize: "15px" }}>{item}</span>
                </div>
              </SectionReveal>
            ))}
          </div>

          <SectionReveal delay={0.3}>
            <p className="font-body text-[#7A6E63] mt-6" style={{ fontSize: "13px", fontStyle: "italic" }}>
              Suites (Premier, Executive) additionally include: equipped kitchen, living
              and dining area, dedicated router per unit.
            </p>
          </SectionReveal>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-24 lg:py-32 bg-[#FAF8F4]">
        <div className="max-w-[800px] mx-auto px-6 lg:px-10">
          <SectionReveal>
            <p
              className="font-ui uppercase text-[#BFA06A] mb-4"
              style={{ fontSize: "11px", fontWeight: 300, letterSpacing: "0.22em" }}
            >
              FAQ
            </p>
            <h2
              className="font-display font-normal text-[#1A1714] mb-12"
              style={{ fontSize: "clamp(32px, 4vw, 48px)", letterSpacing: "0.06em" }}
            >
              Questions about our rooms.
            </h2>
          </SectionReveal>

          <div className="space-y-0">
            {[
              {
                q: "What is the minimum stay?",
                a: "We accommodate both short stays (from 1 night) and extended monthly stays. Monthly packages are available for corporate travelers on long-term assignments.",
              },
              {
                q: "What is included in the rate?",
                a: "Split AC, high-speed Wi-Fi, daily housekeeping, 24-hour reception, room service (7am to 11pm), and power backup. No hidden charges.",
              },
              {
                q: "Can I arrange a room tour before booking?",
                a: "Yes. Contact us on WhatsApp and we will schedule an in-person or video walkthrough at your convenience.",
              },
              {
                q: "Do you offer corporate or extended stay rates?",
                a: "Yes. Monthly rates are available for all room types. Contact us for a custom quote for stays of 30 days or more.",
              },
              {
                q: "How close are you to EON IT Park?",
                a: "2.1 km — approximately 5 minutes by car or two-wheeler. The Shell Petrol Pump on Mundwa-Kharadi Road is directly beside us.",
              },
            ].map(({ q, a }, i) => (
              <SectionReveal key={q} delay={i * 0.08}>
                <div className="py-6 border-b border-[#F0E8DE] last:border-0">
                  <p className="font-display text-xl font-normal text-[#1A1714] mb-2" style={{ letterSpacing: "0.04em" }}>
                    {q}
                  </p>
                  <p className="font-body text-sm text-[#7A6E63] leading-relaxed">
                    {a}
                  </p>
                </div>
              </SectionReveal>
            ))}
          </div>

          <SectionReveal delay={0.5}>
            <div className="mt-12 text-center">
              <p className="font-body text-sm text-[#7A6E63] mb-5">
                Have a question we did not answer?
              </p>
              <a
                href={WA_LINK}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-[#BFA06A] hover:bg-[#D4B88A] text-[#1A1714] font-ui font-medium uppercase tracking-[0.18em] text-[11px] px-7 py-3.5 transition-all duration-200"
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
