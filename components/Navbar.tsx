"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Menu, X, Phone } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const NAV_LINKS = [
  { href: "/rooms", label: "Rooms" },
  { href: "/amenities", label: "Amenities" },
  { href: "/gallery", label: "Gallery" },
  { href: "/location", label: "Location" },
  { href: "/contact", label: "Contact" },
];

const WA_LINK =
  "https://wa.me/918007799365?text=Hi%2C%20I'm%20interested%20in%20a%20room%20at%20Urban%20Nest";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? "bg-[#FAF8F4]/96 backdrop-blur-md border-b border-[#F5EFE6] shadow-sm"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-[1200px] mx-auto px-6 lg:px-10 flex items-center justify-between h-20">
        {/* Logo */}
        <Link href="/" className="flex flex-col leading-none group">
          <span
            className={`font-cormorant text-2xl font-bold tracking-wide transition-colors duration-300 ${
              scrolled ? "text-[#1A1714]" : "text-white"
            }`}
          >
            Urban Nest
          </span>
          <span
            className={`font-dm text-[10px] tracking-[0.22em] uppercase transition-colors duration-300 ${
              scrolled ? "text-[#BFA06A]" : "text-[#D4B88A]"
            }`}
          >
            Premium Ladies PG · Kharadi
          </span>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden lg:flex items-center gap-8">
          {NAV_LINKS.map(({ href, label }) => (
            <Link
              key={href}
              href={href}
              className={`font-dm text-sm tracking-wide transition-colors duration-200 hover:text-[#BFA06A] ${
                scrolled ? "text-[#2C2820]" : "text-white/85"
              }`}
            >
              {label}
            </Link>
          ))}
        </nav>

        {/* Desktop CTAs */}
        <div className="hidden lg:flex items-center gap-4">
          <a
            href="tel:08007799365"
            className={`flex items-center gap-1.5 font-dm text-sm transition-colors duration-200 hover:text-[#BFA06A] ${
              scrolled ? "text-[#7A6E63]" : "text-white/70"
            }`}
          >
            <Phone size={14} strokeWidth={1.5} />
            080077 99365
          </a>
          <a
            href={WA_LINK}
            target="_blank"
            rel="noopener noreferrer"
            className="bg-[#BFA06A] hover:bg-[#D4B88A] text-[#1A1714] font-dm text-sm font-medium px-5 py-2.5 transition-all duration-200 hover:shadow-md active:scale-95"
          >
            Enquire Now
          </a>
        </div>

        {/* Mobile Hamburger */}
        <button
          className={`lg:hidden p-2 -mr-2 transition-colors ${
            scrolled ? "text-[#1A1714]" : "text-white"
          }`}
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Toggle navigation menu"
        >
          {mobileOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.28, ease: "easeInOut" }}
            className="lg:hidden bg-[#FAF8F4] border-t border-[#F5EFE6] overflow-hidden"
          >
            <nav className="px-6 py-8 flex flex-col gap-0">
              {NAV_LINKS.map(({ href, label }, i) => (
                <Link
                  key={href}
                  href={href}
                  onClick={() => setMobileOpen(false)}
                  className="font-cormorant text-2xl text-[#2C2820] py-3 border-b border-[#F5EFE6] last:border-0 hover:text-[#BFA06A] transition-colors"
                >
                  {label}
                </Link>
              ))}
              <div className="pt-6 flex flex-col gap-3">
                <a
                  href="tel:08007799365"
                  className="flex items-center gap-2 font-dm text-sm text-[#7A6E63]"
                >
                  <Phone size={14} strokeWidth={1.5} />
                  080077 99365
                </a>
                <a
                  href={WA_LINK}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-[#BFA06A] text-[#1A1714] font-dm font-medium text-sm px-5 py-3.5 text-center"
                >
                  Enquire on WhatsApp
                </a>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
