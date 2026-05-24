"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const NAV_LINKS = [
  { href: "/rooms", label: "Rooms" },
  { href: "/amenities", label: "Amenities" },
  { href: "/gallery", label: "Gallery" },
  { href: "/location", label: "Location" },
  { href: "/contact", label: "Contact" },
];

const WA_BOOK =
  "https://wa.me/918007799365?text=Hi%2C%20I%20would%20like%20to%20book%20a%20room%20at%20Urban%20Nest.";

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
            className={`font-display text-2xl font-normal tracking-wide transition-colors duration-300 ${
              scrolled ? "text-[#1A1714]" : "text-white"
            }`}
            style={{ letterSpacing: "0.04em" }}
          >
            Urban Nest
          </span>
          <span
            className={`font-ui text-[10px] tracking-[0.22em] uppercase transition-colors duration-300 ${
              scrolled ? "text-[#BFA06A]" : "text-[#D4B88A]"
            }`}
          >
            Boutique Hotel · Kharadi
          </span>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden lg:flex items-center gap-8">
          {NAV_LINKS.map(({ href, label }) => (
            <Link
              key={href}
              href={href}
              className={`font-ui text-[12px] tracking-[0.15em] uppercase transition-colors duration-200 hover:text-[#BFA06A] ${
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
            className={`font-ui text-[12px] tracking-[0.12em] transition-colors duration-200 hover:text-[#BFA06A] ${
              scrolled ? "text-[#7A6E63]" : "text-white/70"
            }`}
          >
            080077 99365
          </a>
          <a
            href={WA_BOOK}
            target="_blank"
            rel="noopener noreferrer"
            className="bg-[#BFA06A] hover:bg-[#D4B88A] text-[#1A1714] font-ui font-medium uppercase tracking-[0.18em] text-[11px] transition-all duration-200"
            style={{ padding: "10px 24px", borderRadius: 0 }}
          >
            Book Now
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
              {NAV_LINKS.map(({ href, label }) => (
                <Link
                  key={href}
                  href={href}
                  onClick={() => setMobileOpen(false)}
                  className="font-display text-2xl text-[#2C2820] py-3 border-b border-[#F5EFE6] last:border-0 hover:text-[#BFA06A] transition-colors"
                  style={{ letterSpacing: "0.04em" }}
                >
                  {label}
                </Link>
              ))}
              <div className="pt-6 flex flex-col gap-3">
                <a
                  href="tel:08007799365"
                  className="font-ui text-sm text-[#7A6E63] tracking-[0.12em]"
                >
                  080077 99365
                </a>
                <a
                  href={WA_BOOK}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-[#BFA06A] text-[#1A1714] font-ui font-medium text-[11px] uppercase tracking-[0.18em] px-5 py-3.5 text-center"
                  style={{ borderRadius: 0 }}
                >
                  Book Now
                </a>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
