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
        className="absolute inset-0 pointer-events-none opacity-[0.28]"
        style={{ backgroundImage: GRAIN, backgroundSize: "256px" }}
      />

      {/* Warm gradient background — subtle depth */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 80% 60% at 15% 50%, rgba(26,20,14,0.0) 0%, rgba(10,8,6,0.5) 100%)",
        }}
      />

      {/* Radial gold glow near headline */}
      <div
        className="absolute pointer-events-none"
        style={{
          top: "10%",
          left: "0%",
          width: "700px",
          height: "700px",
          background:
            "radial-gradient(ellipse at center, rgba(191,160,106,0.06) 0%, transparent 65%)",
        }}
      />

      {/* Subtle vertical accent right */}
      <div className="absolute top-0 right-[15%] w-px h-full bg-gradient-to-b from-transparent via-[#BFA06A]/8 to-transparent" />

      {/* Content */}
      <div className="relative z-10 max-w-[1200px] mx-auto px-6 lg:px-10 pt-32 pb-20 lg:pt-44 lg:pb-24 w-full">
        <div className="grid lg:grid-cols-[1fr_360px] gap-12 lg:gap-20 items-center">

          {/* Left */}
          <div>
            {/* Label above headline */}
            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="font-dm text-[10px] tracking-[0.35em] uppercase text-[#BFA06A] mb-8"
            >
              PREMIUM LADIES PG&nbsp;&nbsp;·&nbsp;&nbsp;KHARADI, PUNE
            </motion.p>

            {/* Headline with left vertical rule */}
            <div className="flex items-start gap-6">
              {/* Vertical gold rule */}
              <motion.div
                initial={{ scaleY: 0, opacity: 0 }}
                animate={{ scaleY: 1, opacity: 1 }}
                transition={{ duration: 0.6, delay: 0.15, ease: "easeOut" }}
                className="shrink-0 w-px bg-[#BFA06A] mt-2"
                style={{ height: "80px", transformOrigin: "top" }}
              />

              <div>
                <motion.h1
                  initial={{ opacity: 0, y: 32 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, delay: 0.1 }}
                  className="font-cormorant font-bold text-white"
                  style={{
                    fontSize: "clamp(64px, 8vw, 96px)",
                    lineHeight: "0.88",
                    letterSpacing: "-0.02em",
                  }}
                >
                  Where Comfort
                  <br />
                  <em
                    style={{ color: "#BFA06A", fontStyle: "italic" }}
                  >
                    Meets Kharadi.
                  </em>
                </motion.h1>
              </div>
            </div>

            {/* Horizontal gold rule */}
            <motion.div
              initial={{ scaleX: 0, opacity: 0 }}
              animate={{ scaleX: 1, opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.3, ease: "easeOut" }}
              className="mt-8 mb-8"
              style={{
                width: "40px",
                height: "1px",
                background: "#BFA06A",
                transformOrigin: "left",
              }}
            />

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.35 }}
              className="font-dm text-[15px] lg:text-[16px] text-white/50 max-w-[460px] leading-[1.75] mb-10"
              style={{ fontWeight: 300 }}
            >
              Fully furnished suites and private rooms, 5 minutes from EON IT
              Park. Designed exclusively for women who take their career and
              comfort seriously.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.45 }}
              className="flex flex-col sm:flex-row gap-3"
            >
              <a
                href={WA_LINK}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2.5 bg-[#BFA06A] hover:bg-[#D4B88A] text-[#1A1714] font-dm font-medium px-8 py-4 transition-all duration-200 hover:shadow-[0_8px_24px_rgba(191,160,106,0.25)] active:scale-95 text-sm tracking-wide"
              >
                <MessageCircle size={16} />
                Enquire on WhatsApp
              </a>
              <Link
                href="/rooms"
                className="inline-flex items-center justify-center gap-2 border border-white/15 hover:border-white/40 text-white/60 hover:text-white font-dm px-8 py-4 transition-all duration-200 group text-sm tracking-wide"
              >
                View All Rooms
                <ArrowRight
                  size={14}
                  className="group-hover:translate-x-1 transition-transform"
                />
              </Link>
            </motion.div>
          </div>

          {/* Right — location card with viewfinder corners */}
          <motion.div
            initial={{ opacity: 0, x: 28 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            className="hidden lg:block"
          >
            <div className="relative p-8" style={{ border: "1px solid rgba(255,255,255,0.06)" }}>
              {/* Viewfinder corner lines — all 4 corners */}
              <div className="absolute top-0 left-0 w-5 h-5 border-t border-l border-[#BFA06A]/60" />
              <div className="absolute top-0 right-0 w-5 h-5 border-t border-r border-[#BFA06A]/60" />
              <div className="absolute bottom-0 left-0 w-5 h-5 border-b border-l border-[#BFA06A]/60" />
              <div className="absolute bottom-0 right-0 w-5 h-5 border-b border-r border-[#BFA06A]/60" />

              <p className="font-dm text-[9px] tracking-[0.32em] uppercase text-[#BFA06A] mb-6">
                Our Address
              </p>
              <p className="font-cormorant text-[22px] text-white font-medium leading-snug mb-2">
                Plot 16, Durvankur Society
              </p>
              <p className="font-dm text-[13px] text-white/35 leading-[1.9] mb-8" style={{ fontWeight: 300 }}>
                Ashoka Nagar, Near Shell Petrol Pump,
                <br />
                Mundwa-Kharadi Road,
                <br />
                Pune 411014
              </p>

              {/* Stats as clean table */}
              <div style={{ borderTop: "1px solid rgba(255,255,255,0.06)" }}>
                {[
                  { label: "EON IT Park", value: "~5 min" },
                  { label: "WTC Kharadi", value: "~6 min" },
                  { label: "Pune Airport", value: "~12 min" },
                ].map(({ label, value }) => (
                  <div
                    key={label}
                    className="flex items-center justify-between py-4"
                    style={{ borderBottom: "1px solid rgba(255,255,255,0.04)" }}
                  >
                    <span className="font-dm text-[12px] text-white/30 tracking-wide" style={{ fontWeight: 300 }}>
                      {label}
                    </span>
                    <span className="font-dm text-[12px] text-[#BFA06A] font-medium tracking-wider">
                      {value}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>

        {/* SCROLL indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2, duration: 0.8 }}
          className="hidden lg:flex flex-col items-center gap-3 mt-24 absolute bottom-10 left-1/2 -translate-x-1/2"
        >
          <span className="font-dm text-[9px] tracking-[0.4em] uppercase text-white/20">
            SCROLL
          </span>
          <div className="relative overflow-hidden" style={{ width: "2px", height: "40px" }}>
            <motion.div
              className="absolute top-0 left-0 w-full bg-[#BFA06A]"
              style={{ height: "100%" }}
              animate={{ y: ["0%", "100%"] }}
              transition={{
                duration: 1.4,
                repeat: Infinity,
                ease: "easeInOut",
                repeatType: "loop",
              }}
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
