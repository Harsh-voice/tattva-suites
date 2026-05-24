"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";

const WA_BASE = "https://wa.me/918007799365?text=";

export default function HeroSection() {
  const [checkIn, setCheckIn] = useState("");
  const [checkOut, setCheckOut] = useState("");

  const handleAvailability = () => {
    const msg =
      checkIn && checkOut
        ? `Hi, I would like to check availability at Urban Nest from ${checkIn} to ${checkOut}.`
        : "Hi, I would like to check availability at Urban Nest.";
    window.open(WA_BASE + encodeURIComponent(msg), "_blank");
  };

  return (
    <section className="relative h-screen min-h-[700px] flex items-center justify-center overflow-hidden">
      <Image
        src="https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&w=1920&q=90"
        alt="Urban Nest Kharadi"
        fill
        priority
        className="object-cover object-center"
        sizes="100vw"
      />

      <div className="absolute inset-0 bg-black/55" />
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(to top, rgba(0,0,0,0.70) 0%, rgba(0,0,0,0.15) 50%, rgba(0,0,0,0.35) 100%)",
        }}
      />
      <div
        className="absolute bottom-0 left-0 right-0 h-48"
        style={{
          background:
            "linear-gradient(to top, rgba(191,160,106,0.08) 0%, transparent 100%)",
        }}
      />

      <div className="relative z-10 text-center px-6 max-w-4xl mx-auto">
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="font-ui text-[10px] tracking-[0.45em] uppercase text-[#BFA06A] mb-8"
        >
          Boutique Hotel &amp; Serviced Apartments&nbsp;&nbsp;·&nbsp;&nbsp;Kharadi, Pune
        </motion.p>

        <motion.div
          initial={{ scaleX: 0, opacity: 0 }}
          animate={{ scaleX: 1, opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="mx-auto mb-8"
          style={{
            width: "48px",
            height: "1px",
            background: "#BFA06A",
            transformOrigin: "center",
          }}
        />

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.15 }}
          className="font-display text-white leading-[0.9] mb-8"
          style={{
            fontSize: "clamp(64px, 9vw, 110px)",
            fontWeight: 400,
            letterSpacing: "0.04em",
          }}
        >
          Where Kharadi
          <br />
          <em
            style={{
              color: "#BFA06A",
              fontStyle: "italic",
              fontFamily: "var(--font-body)",
            }}
          >
            Professionals Come Home.
          </em>
        </motion.h1>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.25 }}
          className="flex items-center justify-center gap-4 mb-6"
        >
          <span
            className="font-display"
            style={{ fontSize: "22px", color: "#BFA06A", fontWeight: 400 }}
          >
            4.4
          </span>
          <div
            style={{
              width: "1px",
              height: "20px",
              background: "rgba(191,160,106,0.4)",
            }}
          />
          <span
            className="font-body"
            style={{ fontSize: "13px", color: "#9a9186", fontStyle: "italic" }}
          >
            Google Rating — Verified Guests
          </span>
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="font-ui text-white/55 max-w-md mx-auto mb-10 leading-[1.8]"
          style={{ fontSize: "14px", fontWeight: 300, letterSpacing: "0.08em" }}
        >
          Fully serviced suites and private rooms, 5 minutes from EON IT Park.
          Daily housekeeping, room service, 24-hour reception.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-10"
        >
          <a
            href={
              WA_BASE +
              encodeURIComponent(
                "Hi, I would like to book a room at Urban Nest."
              )
            }
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2.5 bg-[#BFA06A] hover:bg-[#D4B88A] text-[#1A1714] font-ui font-medium px-9 py-4 transition-all duration-200 hover:shadow-[0_8px_32px_rgba(191,160,106,0.35)] active:scale-95 text-sm tracking-[0.18em] uppercase"
          >
            Book on WhatsApp
          </a>
          <Link
            href="/rooms"
            className="inline-flex items-center gap-2 border border-white/30 hover:border-white/70 text-white/70 hover:text-white font-ui px-9 py-4 transition-all duration-200 text-sm tracking-[0.15em] uppercase"
          >
            Explore Rooms
          </Link>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.5 }}
          className="flex flex-col sm:flex-row items-end justify-center gap-4 max-w-2xl mx-auto"
        >
          <div className="flex-1 w-full sm:w-auto">
            <label
              className="block font-ui text-[10px] tracking-[0.22em] uppercase text-white/40 mb-1"
              htmlFor="checkin"
            >
              Check-in Date
            </label>
            <input
              id="checkin"
              type="date"
              value={checkIn}
              onChange={(e) => setCheckIn(e.target.value)}
              className="w-full bg-transparent outline-none text-[#FAF8F4] font-ui text-[12px] tracking-[0.15em]"
              style={{
                borderBottom: "1px solid rgba(191,160,106,0.4)",
                borderTop: "none",
                borderLeft: "none",
                borderRight: "none",
                borderRadius: 0,
                padding: "12px 0",
                fontWeight: 300,
                colorScheme: "dark",
              }}
            />
          </div>
          <div className="flex-1 w-full sm:w-auto">
            <label
              className="block font-ui text-[10px] tracking-[0.22em] uppercase text-white/40 mb-1"
              htmlFor="checkout"
            >
              Check-out Date
            </label>
            <input
              id="checkout"
              type="date"
              value={checkOut}
              onChange={(e) => setCheckOut(e.target.value)}
              className="w-full bg-transparent outline-none text-[#FAF8F4] font-ui text-[12px] tracking-[0.15em]"
              style={{
                borderBottom: "1px solid rgba(191,160,106,0.4)",
                borderTop: "none",
                borderLeft: "none",
                borderRight: "none",
                borderRadius: 0,
                padding: "12px 0",
                fontWeight: 300,
                colorScheme: "dark",
              }}
            />
          </div>
          <button
            onClick={handleAvailability}
            className="w-full sm:w-auto bg-[#BFA06A] hover:bg-[#D4B88A] text-[#1A1714] font-ui font-medium transition-all duration-200 active:scale-95 whitespace-nowrap uppercase tracking-[0.18em] text-[12px]"
            style={{ padding: "12px 28px", borderRadius: 0 }}
          >
            Check Availability
          </button>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.0, duration: 0.5 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-3"
      >
        <span className="font-ui text-[9px] tracking-[0.4em] uppercase text-white/30">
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
