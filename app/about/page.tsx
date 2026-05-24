import type { Metadata } from "next";
import Link from "next/link";
import { MessageCircle, ArrowRight } from "lucide-react";
import TrustBar from "@/components/TrustBar";
import SectionReveal from "@/components/SectionReveal";

export const metadata: Metadata = {
  title: "About Urban Nest",
  description:
    "Urban Nest is a boutique hotel and serviced apartments in Kharadi, Pune — built for professionals in the EON IT Park and WTC corridor who want hotel service with residential comfort.",
  keywords: [
    "boutique hotel Kharadi Pune",
    "service apartments Kharadi",
    "corporate stay Kharadi",
    "hotel near EON IT Park",
  ],
};

const WA_LINK =
  "https://wa.me/918007799365?text=Hi%2C%20I%20would%20like%20to%20book%20a%20room%20at%20Urban%20Nest.";

const PRINCIPLES = [
  {
    num: "01",
    title: "Hotel service, residential form",
    body: "Daily housekeeping, room service, and 24-hour reception — in a space that is private, furnished, and stays yours for as long as you need it. We do not ask you to choose between a hotel room and an apartment.",
  },
  {
    num: "02",
    title: "No hidden costs",
    body: "AC, housekeeping, Wi-Fi, power backup, and room service are all included. The rate you see is the rate you pay. No maintenance surprises, no seasonal surcharges.",
  },
  {
    num: "03",
    title: "Location above everything",
    body: "5 minutes to EON IT Park, 6 minutes to WTC Kharadi. We selected this address specifically so your commute does not become the reason your evenings disappear.",
  },
  {
    num: "04",
    title: "Designed for extended stays",
    body: "Our rooms and suites are built to live in, not just sleep in. Wardrobe space, study zones, kitchen access in suites, and the kind of internet that actually works for a video call at 9pm.",
  },
];

export default function AboutPage() {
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
          <p
            className="font-ui uppercase text-[#BFA06A] mb-6"
            style={{ fontSize: "11px", fontWeight: 300, letterSpacing: "0.28em" }}
          >
            About
          </p>
          <h1
            className="font-display font-normal text-white leading-[0.92] max-w-3xl mb-8"
            style={{ fontSize: "clamp(52px, 8vw, 88px)", letterSpacing: "0.04em" }}
          >
            A hotel built for the Kharadi corridor.
          </h1>
          <p className="font-body text-white/50 max-w-xl leading-relaxed">
            Urban Nest is a boutique hotel and serviced apartments property in Kharadi, Pune —
            designed for corporate travelers and working professionals who want more than
            a standard room.
          </p>
        </div>
      </section>

      <TrustBar />

      {/* Brand Story */}
      <section className="py-24 lg:py-32 bg-[#FAF8F4]">
        <div className="max-w-[1200px] mx-auto px-6 lg:px-10">
          <div className="grid lg:grid-cols-[1fr_1px_1fr] gap-0 lg:gap-16">
            <SectionReveal direction="left">
              <div className="lg:pr-16">
                <p
                  className="font-ui uppercase text-[#BFA06A] mb-5"
                  style={{ fontSize: "11px", fontWeight: 300, letterSpacing: "0.22em" }}
                >
                  The Story
                </p>
                <h2
                  className="font-display font-normal text-[#1A1714] leading-tight mb-8"
                  style={{ fontSize: "clamp(32px, 4vw, 48px)", letterSpacing: "0.06em" }}
                >
                  Kharadi has the best offices in Pune. The accommodation did not match.
                </h2>
                <div className="space-y-5 font-body text-[#7A6E63] leading-relaxed">
                  <p>
                    EON IT Park employs tens of thousands of professionals.
                    WTC Kharadi is one of Pune&apos;s most prestigious commercial addresses.
                    And yet, the professionals working there were forced to choose between
                    overpriced apartments and stays that treated comfort as optional.
                  </p>
                  <p>
                    Urban Nest was built to close that gap. A boutique hotel and serviced
                    apartments property designed from the ground up for extended corporate
                    stays — private rooms, full hotel services, working internet, and a
                    location that actually makes your daily life easier.
                  </p>
                  <p>
                    Not a converted building with a new name. A purpose-designed property
                    with a front desk, daily housekeeping, room service, and an address
                    you hand to clients without hesitation.
                  </p>
                </div>
              </div>
            </SectionReveal>

            <div className="hidden lg:block w-px bg-[#E8DDD0] self-stretch" />

            <SectionReveal direction="right" delay={0.15}>
              <div className="mt-12 lg:mt-0 lg:pl-16">
                <p
                  className="font-ui uppercase text-[#BFA06A] mb-5"
                  style={{ fontSize: "11px", fontWeight: 300, letterSpacing: "0.22em" }}
                >
                  By the numbers
                </p>
                <div className="space-y-0">
                  {[
                    { value: "19", label: "Serviced units" },
                    { value: "4", label: "Room types" },
                    { value: "4.4 / 5", label: "Google rating" },
                    { value: "5 min", label: "From EON IT Park" },
                    { value: "24/7", label: "Reception and security" },
                    { value: "Daily", label: "Housekeeping" },
                  ].map(({ value, label }) => (
                    <div
                      key={label}
                      className="flex items-center justify-between py-5 border-b border-[#F0E8DE] last:border-0"
                    >
                      <span className="font-body text-sm text-[#7A6E63]">
                        {label}
                      </span>
                      <span
                        className="font-display font-normal text-[#BFA06A]"
                        style={{ fontSize: "24px", letterSpacing: "0.04em" }}
                      >
                        {value}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </SectionReveal>
          </div>
        </div>
      </section>

      {/* Principles */}
      <section className="py-24 lg:py-32 bg-[#F5EFE6]">
        <div className="max-w-[1200px] mx-auto px-6 lg:px-10">
          <SectionReveal>
            <p
              className="font-ui uppercase text-[#BFA06A] mb-4"
              style={{ fontSize: "11px", fontWeight: 300, letterSpacing: "0.22em" }}
            >
              Our Principles
            </p>
            <h2
              className="font-display font-normal text-[#1A1714] leading-tight mb-14 max-w-xl"
              style={{ fontSize: "clamp(32px, 4vw, 52px)", letterSpacing: "0.06em" }}
            >
              Four things we do not compromise on.
            </h2>
          </SectionReveal>

          <div className="grid md:grid-cols-2 gap-px bg-[#E8DDD0]">
            {PRINCIPLES.map(({ num, title, body }, i) => (
              <SectionReveal key={num} delay={i * 0.1}>
                <div className="bg-[#F5EFE6] p-8 lg:p-10">
                  <span
                    className="font-ui uppercase text-[#BFA06A] mb-4 block"
                    style={{ fontSize: "11px", fontWeight: 300, letterSpacing: "0.22em" }}
                  >
                    {num}
                  </span>
                  <h3
                    className="font-display font-normal text-[#1A1714] mb-3"
                    style={{ fontSize: "22px", letterSpacing: "0.04em" }}
                  >
                    {title}
                  </h3>
                  <p className="font-body text-sm text-[#7A6E63] leading-relaxed">
                    {body}
                  </p>
                </div>
              </SectionReveal>
            ))}
          </div>
        </div>
      </section>

      {/* What makes us different */}
      <section className="py-24 lg:py-32 bg-[#FAF8F4]">
        <div className="max-w-[1200px] mx-auto px-6 lg:px-10">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <SectionReveal>
              <p
                className="font-ui uppercase text-[#BFA06A] mb-5"
                style={{ fontSize: "11px", fontWeight: 300, letterSpacing: "0.22em" }}
              >
                The Difference
              </p>
              <h2
                className="font-display font-normal text-[#1A1714] leading-tight mb-8"
                style={{ fontSize: "clamp(32px, 4vw, 52px)", letterSpacing: "0.06em" }}
              >
                Hotel service. Your own room.
              </h2>
              <ul className="space-y-4">
                {[
                  "Private room with a lock — not shared sleeping quarters",
                  "Dedicated high-speed Wi-Fi per unit, not shared building bandwidth",
                  "Split AC in every room — not just the corridor",
                  "Smart door locks, no physical key to lose",
                  "Daily housekeeping as standard",
                  "Room service available 7am to 11pm",
                  "24-hour reception — always staffed",
                  "5 minutes from EON IT Park",
                ].map((point) => (
                  <li key={point} className="flex items-start gap-3">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#BFA06A] mt-2.5 shrink-0" />
                    <span className="font-body text-sm text-[#2C2820]">{point}</span>
                  </li>
                ))}
              </ul>
            </SectionReveal>

            <SectionReveal direction="right" delay={0.15}>
              <div className="bg-[#1A1714] p-10">
                <p
                  className="font-ui uppercase text-[#BFA06A] mb-6"
                  style={{ fontSize: "10px", fontWeight: 300, letterSpacing: "0.22em" }}
                >
                  Our address
                </p>
                <p
                  className="font-display text-white font-normal leading-snug mb-5"
                  style={{ fontSize: "28px", letterSpacing: "0.04em" }}
                >
                  Plot 16, Durvankur Society,
                  <br />
                  Ashoka Nagar
                </p>
                <p className="font-body text-white/40 mb-8" style={{ fontStyle: "italic" }}>
                  Near Shell Petrol Pump,
                  <br />
                  Mundwa-Kharadi Road,
                  <br />
                  Pune 411014
                </p>
                <a
                  href={WA_LINK}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 bg-[#BFA06A] hover:bg-[#D4B88A] text-[#1A1714] font-ui font-medium uppercase tracking-[0.18em] text-[11px] px-6 py-3 transition-all duration-200 w-full justify-center"
                >
                  <MessageCircle size={16} />
                  Schedule a Visit
                </a>
              </div>
            </SectionReveal>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-[#F5EFE6] border-t border-[#E8DDD0]">
        <div className="max-w-[1200px] mx-auto px-6 lg:px-10 flex flex-col lg:flex-row items-center justify-between gap-8">
          <SectionReveal>
            <div>
              <p
                className="font-display font-normal text-[#1A1714] mb-2"
                style={{ fontSize: "28px", letterSpacing: "0.04em" }}
              >
                Interested in a room?
              </p>
              <p className="font-body text-sm text-[#7A6E63]" style={{ fontStyle: "italic" }}>
                4.4 out of 5 on Google — Kharadi, Pune
              </p>
            </div>
          </SectionReveal>
          <SectionReveal delay={0.1}>
            <div className="flex flex-col sm:flex-row gap-3">
              <a
                href={WA_LINK}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 bg-[#BFA06A] hover:bg-[#D4B88A] text-[#1A1714] font-ui font-medium uppercase tracking-[0.18em] text-[11px] px-6 py-3 transition-all duration-200"
              >
                <MessageCircle size={16} />
                Book on WhatsApp
              </a>
              <Link
                href="/rooms"
                className="flex items-center gap-2 border border-[#1A1714] text-[#1A1714] hover:bg-[#1A1714] hover:text-white font-ui font-medium uppercase tracking-[0.15em] text-[11px] px-6 py-3 transition-all duration-200 group"
              >
                View Rooms
                <ArrowRight
                  size={14}
                  className="group-hover:translate-x-1 transition-transform"
                />
              </Link>
            </div>
          </SectionReveal>
        </div>
      </section>
    </>
  );
}
