"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { MessageCircle } from "lucide-react";

const WA_LINK =
  "https://wa.me/918007799365?text=Hi%2C%20I'm%20interested%20in%20a%20room%20at%20Urban%20Nest";

export default function HeroSection() {
  return (
    <section className="relative h-screen min-h-[700px] flex items-center justify-center overflow-hidden">
      {/* Full-bleed background photo */}
      <Image
        src="https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&w=1920&q=90"
        alt="Urban Nest"
        fill
        priority
        className="object-cover object-center"
        sizes="100vw"
      />

      {/* Layered dark overlays for depth */}
      <div className="absolute inset-0 bg-black/55" />
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(to top, rgba(0,0,0,0.70) 0%, rgba(0,0,0,0.15) 50%, rgba(0,0,0,0.35) 100%)",
        }}
      />

      {/* Subtle warm gold tint at bottom */}
      <div
        className="absolute bottom-0 left-0 right-0 h-48"
        style={{
          background:
            "linear-gradient(to top, rgba(191,160,106,0.08) 0%, transparent 100%)",
        }}
      />

      {/* Content — centered like Taj / Four Seasons */}
      <div className="relative z-10 text-center px-6 max-w-4xl mx-auto">
        {/* Eyebrow label */}
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="font-dm text-[10px] tracking-[0.45em] uppercase text-[#BFA06A] mb-8"
        >
          Premium Ladies PG&nbsp;&nbsp;·&nbsp;&nbsp;Kharadi, Pune
        </motion.p>

        {/* Thin gold line */}
        <motion.div
          initial={{ scaleX: 0, opacity: 0 }}
          animate={{ scaleX: 1, opacity: 1 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="mx-auto mb-8"
          style={{
            width: "48px",
            height: "1px",
            background: "#BFA06A",
            transformOrigin: "center",
          }}
        />

        {/* Main headline */}
        <motion.h1
          initial={{ opacity: 0, y: 32 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.15 }}
          className="font-cormorant text-white leading-[0.9] mb-8"
          style={{
            fontSize: "clamp(72px, 10vw, 120px)",
            fontWeight: 400,
            letterSpacing: "-0.02em",
          }}
        >
          Where Comfort
          <br />
          <em style={{ color: "#BFA06A", fontStyle: "italic" }}>
            Meets Kharadi.
          </em>
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.35 }}
          className="font-dm text-white/55 max-w-md mx-auto mb-12 leading-[1.8]"
          style={{ fontSize: "15px", fontWeight: 300 }}
        >
          Fully furnished suites and private rooms, 5 minutes from EON IT Park.
          Exclusively for women.
        </motion.p>

        {/* CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.5 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <a
            href={WA_LINK}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2.5 bg-[#BFA06A] hover:bg-[#D4B88A] text-[#1A1714] font-dm font-medium px-9 py-4 transition-all duration-200 hover:shadow-[0_8px_32px_rgba(191,160,106,0.35)] active:scale-95 text-sm tracking-[0.08em] uppercase"
          >
            <MessageCircle size={15} />
            Enquire on WhatsApp
          </a>
          <Link
            href="/rooms"
            className="inline-flex items-center gap-2 border border-white/30 hover:border-white/70 text-white/70 hover:text-white font-dm px-9 py-4 transition-all duration-200 text-sm tracking-[0.08em] uppercase"
          >
            Explore Rooms
          </Link>
        </motion.div>
      </div>

      {/* Bottom scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2, duration: 0.8 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-3"
      >
        <span className="font-dm text-[9px] tracking-[0.4em] uppercase text-white/30">
          Scroll
        </span>
        <div
          className="relative overflow-hidden"
          style={{ width: "1px", height: "48px" }}
        >
          <motion.div
            className="absolute top-0 left-0 w-full bg-[#BFA06A]"
            style={{ height: "100%" }}
            animate={{ y: ["0%", "100%"] }}
            transition={{
              duration: 1.6,
              repeat: Infinity,
              ease: "easeInOut",
              repeatType: "loop",
            }}
          />
        </div>
      </motion.div>
    </section>
  );
}
