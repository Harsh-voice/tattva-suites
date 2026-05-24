import type { Metadata } from "next";
import Link from "next/link";
import { MessageCircle, MapPin, Clock, ArrowRight } from "lucide-react";
import TrustBar from "@/components/TrustBar";
import SectionReveal from "@/components/SectionReveal";
import { landmarks, directions } from "@/data/landmarks";

export const metadata: Metadata = {
  title: "Location & Directions",
  description:
    "Urban Nest is located on Mundwa-Kharadi Road, Pune — 5 min from EON IT Park, 6 min from WTC Kharadi. Directions from Hinjewadi, Magarpatta, and Viman Nagar.",
};

const WA_LINK =
  "https://wa.me/918007799365?text=Hi%2C%20I'm%20interested%20in%20a%20room%20at%20Urban%20Nest";

const CATEGORY_LABEL: Record<string, string> = {
  work: "IT Hubs",
  daily: "Daily Needs",
  transport: "Transport",
  health: "Health",
};

export default function LocationPage() {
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
            Location
          </p>
          <h1 className="font-cormorant text-5xl lg:text-7xl font-bold text-white leading-[0.92] mb-8 max-w-2xl">
            Five minutes from where Pune works.
          </h1>
          <div className="flex items-start gap-3">
            <MapPin size={16} strokeWidth={1.5} className="text-[#BFA06A] mt-0.5 shrink-0" />
            <p className="font-dm text-base text-white/50">
              Plot 16, Durvankur Society, Ashoka Nagar,
              <br />
              Near Shell Petrol Pump, Mundwa-Kharadi Road, Pune 411014
            </p>
          </div>
        </div>
      </section>

      <TrustBar />

      {/* Map + Landmark List */}
      <section className="py-24 lg:py-32 bg-[#FAF8F4]">
        <div className="max-w-[1200px] mx-auto px-6 lg:px-10">
          <div className="grid lg:grid-cols-[1fr_420px] gap-16 items-start">
            {/* Left — map embed */}
            <SectionReveal direction="left">
              <p className="font-dm text-[11px] tracking-[0.2em] uppercase text-[#BFA06A] mb-6">
                Map
              </p>
              <div className="aspect-[4/3] bg-[#F5EFE6] border border-[#E8DDD0] relative overflow-hidden">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3782.3426694246!2d73.9458!3d18.5537!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bc2c3b87c3b4a7f%3A0x0!2sMundwa-Kharadi+Road%2C+Pune!5e0!3m2!1sen!2sin!4v1234567890"
                  width="100%"
                  height="100%"
                  style={{ border: 0, position: "absolute", inset: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Urban Nest location map"
                />
                <div className="absolute inset-0 flex items-center justify-center bg-[#F5EFE6] pointer-events-none">
                  <div className="text-center">
                    <MapPin size={32} strokeWidth={1} className="text-[#BFA06A] mx-auto mb-3" />
                    <p className="font-dm text-sm text-[#7A6E63]">
                      Mundwa-Kharadi Road
                    </p>
                    <p className="font-dm text-xs text-[#BFA06A] mt-1">
                      Near Shell Petrol Pump
                    </p>
                  </div>
                </div>
              </div>
              <a
                href="https://maps.google.com/?q=Plot+16+Durvankur+Society+Ashoka+Nagar+Kharadi+Pune"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 font-dm text-sm text-[#BFA06A] hover:text-[#D4B88A] transition-colors mt-4"
              >
                Open in Google Maps
                <ArrowRight size={13} />
              </a>
            </SectionReveal>

            {/* Right — landmark list */}
            <SectionReveal direction="right" delay={0.15}>
              <p className="font-dm text-[11px] tracking-[0.2em] uppercase text-[#BFA06A] mb-6">
                Landmarks
              </p>
              <ul>
                {landmarks.map(({ number, name, distance, time, description, category }) => (
                  <li
                    key={number}
                    className="flex gap-5 py-5 border-b border-[#F0E8DE] last:border-0"
                  >
                    <span className="font-dm text-[11px] text-[#BFA06A] tracking-wider w-6 shrink-0 pt-0.5">
                      {number}
                    </span>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-1 flex-wrap">
                        <p className="font-dm text-sm font-medium text-[#2C2820]">
                          {name}
                        </p>
                        <span className="font-dm text-[10px] tracking-wide uppercase text-[#7A6E63] bg-[#F5EFE6] px-2 py-0.5">
                          {CATEGORY_LABEL[category]}
                        </span>
                      </div>
                      <p className="font-dm text-xs text-[#7A6E63] mb-1.5">
                        {description}
                      </p>
                      <div className="flex items-center gap-4">
                        <span className="flex items-center gap-1 font-dm text-xs text-[#BFA06A]">
                          <MapPin size={11} />
                          {distance}
                        </span>
                        <span className="flex items-center gap-1 font-dm text-xs text-[#7A6E63]">
                          <Clock size={11} />
                          {time}
                        </span>
                      </div>
                    </div>
                  </li>
                ))}
              </ul>
            </SectionReveal>
          </div>
        </div>
      </section>

      {/* Directions */}
      <section className="py-24 lg:py-28 bg-[#1A1714]">
        <div className="max-w-[1200px] mx-auto px-6 lg:px-10">
          <SectionReveal>
            <p className="font-dm text-[11px] tracking-[0.2em] uppercase text-[#BFA06A] mb-4">
              Directions
            </p>
            <h2 className="font-cormorant text-4xl lg:text-5xl font-bold text-white mb-12">
              Getting here.
            </h2>
          </SectionReveal>

          <div className="grid md:grid-cols-3 gap-px bg-[#2C2820]">
            {directions.map(({ from, steps, duration }, i) => (
              <SectionReveal key={from} delay={i * 0.12}>
                <div className="bg-[#1A1714] p-8 h-full">
                  <div className="flex items-start justify-between gap-3 mb-5">
                    <p className="font-cormorant text-xl font-bold text-white">
                      {from}
                    </p>
                    <span className="font-dm text-xs text-[#BFA06A] bg-[#2C2820] px-2.5 py-1 whitespace-nowrap shrink-0">
                      {duration}
                    </span>
                  </div>
                  <p className="font-dm text-sm text-[#7A6E63] leading-relaxed">
                    {steps}
                  </p>
                </div>
              </SectionReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Why Kharadi */}
      <section className="py-24 lg:py-32 bg-[#FAF8F4]">
        <div className="max-w-[1200px] mx-auto px-6 lg:px-10">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <SectionReveal>
              <p className="font-dm text-[11px] tracking-[0.2em] uppercase text-[#BFA06A] mb-5">
                Why Kharadi?
              </p>
              <h2 className="font-cormorant text-4xl lg:text-5xl font-bold text-[#1A1714] leading-tight mb-8">
                Pune&apos;s fastest-growing IT corridor — and you&apos;d be 5 minutes from the centre of it.
              </h2>
              <div className="space-y-5 font-dm text-[#7A6E63] leading-relaxed text-sm">
                <p>
                  Kharadi went from a residential suburb to Pune&apos;s most
                  coveted business address in under a decade. EON IT Park alone
                  houses over 150 tech companies. WTC Kharadi brought Fortune
                  500 names to the neighbourhood.
                </p>
                <p>
                  Infrastructure followed: wide roads, multiple banks, hospitals,
                  supermarkets, cafes, and fast food — all within 1–2 km of our
                  building. The Pune airport is 4.2 km away.
                </p>
                <p>
                  Choosing accommodation in Kharadi means a shorter commute,
                  more evening time, and a neighbourhood that&apos;s still growing —
                  meaning property values and living standards here only go one
                  direction.
                </p>
              </div>
            </SectionReveal>

            <SectionReveal direction="right" delay={0.15}>
              <div className="space-y-0">
                {[
                  { label: "Tech companies in EON IT Park", value: "150+" },
                  { label: "Distance to Pune Airport", value: "4.2 km" },
                  { label: "Daily commuters to Kharadi", value: "50,000+" },
                  { label: "WTC Kharadi — from our door", value: "2.4 km" },
                  { label: "Hospitals within 2 km", value: "3" },
                  { label: "Years of infrastructure growth", value: "10+" },
                ].map(({ label, value }) => (
                  <div
                    key={label}
                    className="flex items-center justify-between py-5 border-b border-[#F0E8DE] last:border-0"
                  >
                    <span className="font-dm text-sm text-[#7A6E63]">{label}</span>
                    <span className="font-cormorant text-2xl font-bold text-[#BFA06A]">
                      {value}
                    </span>
                  </div>
                ))}
              </div>
            </SectionReveal>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-[#F5EFE6] border-t border-[#E8DDD0]">
        <div className="max-w-[1200px] mx-auto px-6 lg:px-10 flex flex-col sm:flex-row items-center justify-between gap-6">
          <SectionReveal>
            <p className="font-cormorant text-2xl font-bold text-[#1A1714]">
              Come see it for yourself.
            </p>
            <p className="font-dm text-sm text-[#7A6E63] mt-1">
              WhatsApp us to schedule a room tour
            </p>
          </SectionReveal>
          <SectionReveal delay={0.1}>
            <a
              href={WA_LINK}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 bg-[#BFA06A] hover:bg-[#D4B88A] text-[#1A1714] font-dm font-medium px-7 py-4 transition-all duration-200"
            >
              <MessageCircle size={17} />
              Schedule a Visit
            </a>
          </SectionReveal>
        </div>
      </section>
    </>
  );
}
