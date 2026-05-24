"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { MessageCircle, ArrowRight } from "lucide-react";

const WA_LINK =
  "https://wa.me/918007799365?text=Hi%2C%20I'm%20interested%20in%20a%20room%20at%20Urban%20Nest";

const GRAIN = `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)' opacity='1'/%3E%3C/svg%3E")`;

export default function HeroSection() {
  return (
    <section className="relative min-h-screen bg-[#1A1714] flex items-center overflow-hidden">
      {/* Grain overlay */}
      <div
        className="absolute inset-0 pointer-events-none opacity-[0.32]"
        style={{ backgroundImage: GRAIN, backgroundSize: "256px" }}
      />

      {/* Subtle vertical accent */}
      <div className="absolute top-0 right-[15%] w-px h-full bg-gradient-to-b from-transparent via-[#BFA06A]/10 to-transparent" />

      {/* Content */}
      <div className="relative z-10 max-w-[1200px] mx-auto px-6 lg:px-10 pt-32 pb-20 lg:pt-44 lg:pb-24 w-full">
        <div className="grid lg:grid-cols-[1fr_340px] gap-12 lg:gap-16 items-center">
          {/* Left */}
          <div>
            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="font-dm text-[11px] tracking-[0.28em] uppercase text-[#BFA06A] mb-7"
            >
              Premium Ladies PG · Kharadi, Pune
            </motion.p>

            <motion.h1
              initial={{ opacity: 0, y: 28 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.1 }}
              className="font-cormorant text-[60px] lg:text-[80px] xl:text-[92px] font-bold text-white leading-[0.92] tracking-tight mb-8"
            >
              Where Comfort
              <br />
              <em className="text-[#BFA06A] not-italic">Meets Kharadi.</em>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.25 }}
              className="font-dm text-base lg:text-[17px] text-white/55 max-w-[480px] leading-relaxed mb-10"
            >
              19 fully furnished units, 5 minutes from EON IT Park. Designed
              exclusively for women who take their career and comfort seriously.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.35 }}
              className="flex flex-col sm:flex-row gap-3"
            >
              <a
                href={WA_LINK}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 bg-[#BFA06A] hover:bg-[#D4B88A] text-[#1A1714] font-dm font-medium px-7 py-4 transition-all duration-200 hover:shadow-lg active:scale-95"
              >
                <MessageCircle size={17} />
                Enquire on WhatsApp
              </a>
              <Link
                href="/rooms"
                className="inline-flex items-center justify-center gap-2 border border-white/20 hover:border-white/50 text-white/80 hover:text-white font-dm px-7 py-4 transition-all duration-200 group"
              >
                View All Rooms
                <ArrowRight
                  size={15}
                  className="group-hover:translate-x-1 transition-transform"
                />
              </Link>
            </motion.div>
          </div>

          {/* Right — location card */}
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, delay: 0.4 }}
            className="hidden lg:block"
          >
            <div className="border border-white/[0.08] p-8 relative">
              <div className="absolute top-0 left-0 w-8 h-8 border-t border-l border-[#BFA06A]/40" />
              <div className="absolute bottom-0 right-0 w-8 h-8 border-b border-r border-[#BFA06A]/40" />

              <p className="font-dm text-[10px] tracking-[0.22em] uppercase text-[#BFA06A] mb-4">
                Our Address
              </p>
              <p className="font-cormorant text-xl text-white font-medium leading-snug mb-3">
                Plot 16, Durvankur Society
              </p>
              <p className="font-dm text-sm text-white/40 leading-relaxed mb-7">
                Ashoka Nagar, Near Shell Petrol Pump,
                <br />
                Mundwa-Kharadi Road,
                <br />
                Pune 411014
              </p>

              <div className="space-y-3">
                {[
                  { label: "EON IT Park", value: "~5 min" },
                  { label: "WTC Kharadi", value: "~6 min" },
                  { label: "Pune Airport", value: "~12 min" },
                ].map(({ label, value }) => (
                  <div
                    key={label}
                    className="flex items-center justify-between border-t border-white/[0.06] pt-3"
                  >
                    <span className="font-dm text-xs text-white/35">{label}</span>
                    <span className="font-dm text-xs text-[#BFA06A] font-medium">
                      {value}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>

        {/* Scroll hint */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.1, duration: 0.8 }}
          className="hidden lg:flex items-center gap-3 mt-20"
        >
          <div className="w-8 h-px bg-[#BFA06A]/40" />
          <span className="font-dm text-[10px] tracking-[0.25em] uppercase text-white/25">
            Scroll to explore
          </span>
        </motion.div>
      </div>
    </section>
  );
}
