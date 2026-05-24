import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, MessageCircle, CheckCircle2 } from "lucide-react";
import TrustBar from "@/components/TrustBar";
import SectionReveal from "@/components/SectionReveal";

export const metadata: Metadata = {
  title: "About Urban Nest",
  description:
    "Urban Nest is a premium ladies-only PG in Kharadi, Pune — built for working women in the EON IT Park and WTC corridor.",
};

const WA_LINK =
  "https://wa.me/918007799365?text=Hi%2C%20I'm%20interested%20in%20a%20room%20at%20Urban%20Nest";

const VALUES = [
  {
    num: "01",
    title: "Privacy as a baseline",
    body: "Every occupant gets a private, lockable bedroom. Shared living spaces are designed to feel like home — not a hostel corridor.",
  },
  {
    num: "02",
    title: "No hidden costs",
    body: "AC, housekeeping, Wi-Fi, power backup — all included. The rent you see is the rent you pay. No maintenance surprises at month-end.",
  },
  {
    num: "03",
    title: "Safety is structural",
    body: "24-hour CCTV, smart door locks, ladies-only occupancy by policy — not just a notice on the wall. The building is designed around it.",
  },
  {
    num: "04",
    title: "Location over everything",
    body: "5 minutes to EON IT Park, 6 to WTC. We picked the plot specifically so your commute never becomes the reason your evenings disappear.",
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
          <p className="font-dm text-[11px] tracking-[0.28em] uppercase text-[#BFA06A] mb-6">
            About
          </p>
          <h1 className="font-cormorant text-5xl lg:text-7xl font-normal text-white leading-[0.92] max-w-3xl mb-8">
            We built what we wished existed.
          </h1>
          <p className="font-dm text-base text-white/50 max-w-xl leading-relaxed">
            Urban Nest is a premium ladies-only PG in Kharadi — created for
            working women who want to live well, not just survive their
            accommodation.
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
                <p className="font-dm text-[11px] tracking-[0.2em] uppercase text-[#BFA06A] mb-5">
                  The Story
                </p>
                <h2 className="font-cormorant text-4xl lg:text-[42px] font-normal text-[#1A1714] leading-tight mb-8">
                  Kharadi&apos;s IT corridor has the best jobs in Pune. The
                  accommodation didn&apos;t match.
                </h2>
                <div className="space-y-5 font-dm text-[#7A6E63] leading-relaxed">
                  <p>
                    EON IT Park employs tens of thousands of professionals. WTC
                    Kharadi is one of Pune&apos;s most prestigious commercial
                    addresses. And yet, the women working there were choosing
                    between overpriced apartments they couldn&apos;t afford alone
                    and PGs that treated comfort as optional.
                  </p>
                  <p>
                    Urban Nest was built to close that gap. A building designed
                    from the ground up for women professionals — private rooms,
                    real furnishings, working internet, and a location that
                    actually makes your daily life easier.
                  </p>
                  <p>
                    Not a hostel with a new coat of paint. An address you&apos;re
                    comfortable giving out.
                  </p>
                </div>
              </div>
            </SectionReveal>

            <div className="hidden lg:block w-px bg-[#E8DDD0] self-stretch" />

            <SectionReveal direction="right" delay={0.15}>
              <div className="mt-12 lg:mt-0 lg:pl-16">
                <p className="font-dm text-[11px] tracking-[0.2em] uppercase text-[#BFA06A] mb-5">
                  By the numbers
                </p>
                <div className="space-y-0">
                  {[
                    { value: "19", label: "Premium furnished units" },
                    { value: "4", label: "Room types — 3BHK to Deluxe" },
                    { value: "4.4★", label: "Google rating" },
                    { value: "5 min", label: "From EON IT Park" },
                    { value: "24/7", label: "CCTV & smart locks" },
                    { value: "6×", label: "Housekeeping per week" },
                  ].map(({ value, label }) => (
                    <div
                      key={label}
                      className="flex items-center justify-between py-5 border-b border-[#F0E8DE] last:border-0"
                    >
                      <span className="font-dm text-sm text-[#7A6E63]">
                        {label}
                      </span>
                      <span className="font-cormorant text-2xl font-normal text-[#BFA06A]">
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

      {/* Values */}
      <section className="py-24 lg:py-32 bg-[#F5EFE6]">
        <div className="max-w-[1200px] mx-auto px-6 lg:px-10">
          <SectionReveal>
            <p className="font-dm text-[11px] tracking-[0.2em] uppercase text-[#BFA06A] mb-4">
              Our Principles
            </p>
            <h2 className="font-cormorant text-4xl lg:text-5xl font-normal text-[#1A1714] leading-tight mb-14 max-w-xl">
              Four things we won&apos;t compromise on.
            </h2>
          </SectionReveal>

          <div className="grid md:grid-cols-2 gap-px bg-[#E8DDD0]">
            {VALUES.map(({ num, title, body }, i) => (
              <SectionReveal key={num} delay={i * 0.1}>
                <div className="bg-[#F5EFE6] p-8 lg:p-10">
                  <span className="font-dm text-[11px] tracking-[0.2em] uppercase text-[#BFA06A] mb-4 block">
                    {num}
                  </span>
                  <h3 className="font-cormorant text-2xl font-normal text-[#1A1714] mb-3">
                    {title}
                  </h3>
                  <p className="font-dm text-sm text-[#7A6E63] leading-relaxed">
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
              <p className="font-dm text-[11px] tracking-[0.2em] uppercase text-[#BFA06A] mb-5">
                The Difference
              </p>
              <h2 className="font-cormorant text-4xl lg:text-5xl font-normal text-[#1A1714] leading-tight mb-8">
                The kind of PG your parents won&apos;t worry about.
              </h2>
              <ul className="space-y-4">
                {[
                  "Private bedroom with a lock — no shared sleeping",
                  "Dedicated high-speed Wi-Fi per flat, not shared building bandwidth",
                  "Split AC in every bedroom — not just the common area",
                  "Smart door locks, no physical key to lose",
                  "Ladies-only building — enforced by design",
                  "Daily housekeeping, 6 days a week",
                  "Power backup for essentials",
                  "5 minutes from EON IT Park",
                ].map((point) => (
                  <li key={point} className="flex items-start gap-3">
                    <CheckCircle2
                      size={16}
                      className="text-[#BFA06A] mt-0.5 shrink-0"
                      strokeWidth={1.5}
                    />
                    <span className="font-dm text-sm text-[#2C2820]">{point}</span>
                  </li>
                ))}
              </ul>
            </SectionReveal>

            <SectionReveal direction="right" delay={0.15}>
              <div className="bg-[#1A1714] p-10">
                <p className="font-dm text-[10px] tracking-[0.22em] uppercase text-[#BFA06A] mb-6">
                  Our address
                </p>
                <p className="font-cormorant text-3xl text-white font-medium leading-snug mb-5">
                  Plot 16, Durvankur Society,
                  <br />
                  Ashoka Nagar
                </p>
                <p className="font-dm text-sm text-white/40 mb-8">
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
                  className="flex items-center gap-2 bg-[#BFA06A] hover:bg-[#D4B88A] text-[#1A1714] font-dm font-medium px-6 py-3 transition-all duration-200 w-full justify-center"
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
              <p className="font-cormorant text-3xl font-normal text-[#1A1714] mb-2">
                Interested in a room?
              </p>
              <p className="font-dm text-sm text-[#7A6E63]">
                4.4★ Google rating · Ladies-only · Kharadi
              </p>
            </div>
          </SectionReveal>
          <SectionReveal delay={0.1}>
            <div className="flex flex-col sm:flex-row gap-3">
              <a
                href={WA_LINK}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 bg-[#BFA06A] hover:bg-[#D4B88A] text-[#1A1714] font-dm font-medium px-6 py-3 transition-all duration-200"
              >
                <MessageCircle size={16} />
                Enquire on WhatsApp
              </a>
              <Link
                href="/rooms"
                className="flex items-center gap-2 border border-[#1A1714] text-[#1A1714] hover:bg-[#1A1714] hover:text-white font-dm font-medium px-6 py-3 transition-all duration-200 group"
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
