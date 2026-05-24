import type { Metadata } from "next";
import Link from "next/link";
import { MessageCircle, Wifi, Wind, Shield, Layers, Car, Sparkles, Zap, Sun, Lock, Camera, UtensilsCrossed } from "lucide-react";
import TrustBar from "@/components/TrustBar";
import SectionReveal from "@/components/SectionReveal";

export const metadata: Metadata = {
  title: "Hotel Amenities",
  description:
    "Urban Nest hotel amenities — split AC, high-speed Wi-Fi, 24/7 CCTV, smart locks, daily housekeeping, room service, equipped kitchen, private balconies. Kharadi, Pune.",
  keywords: [
    "boutique hotel Kharadi amenities",
    "service apartments Kharadi",
    "hotel near EON IT Park",
    "corporate stay Kharadi",
  ],
};

const WA_LINK =
  "https://wa.me/918007799365?text=Hi%2C%20I%20would%20like%20to%20book%20a%20room%20at%20Urban%20Nest.";

const CATEGORIES = [
  {
    id: "connectivity",
    label: "Connectivity",
    items: [
      {
        Icon: Wifi,
        label: "High-Speed Wi-Fi",
        desc: "Dedicated router per unit — 100 Mbps fibre, not shared building bandwidth. No buffering, no throttling.",
      },
      {
        Icon: Zap,
        label: "Power Backup",
        desc: "Inverter backup for fans, lights, and Wi-Fi during grid outages. Your laptop and router stay on.",
      },
    ],
  },
  {
    id: "comfort",
    label: "Comfort",
    items: [
      {
        Icon: Wind,
        label: "Split AC",
        desc: "Energy-efficient inverter ACs in every room — not just common areas.",
      },
      {
        Icon: Sparkles,
        label: "Daily Housekeeping",
        desc: "Professional cleaning every morning. Fresh linen and towels included.",
      },
      {
        Icon: UtensilsCrossed,
        label: "Equipped Kitchen",
        desc: "Hob, chimney, refrigerator, and cookware in all suites. Meal prep without leaving the property.",
      },
      {
        Icon: Sun,
        label: "Private Balconies",
        desc: "Available on Signature King and Deluxe Balcony rooms — your own outdoor space.",
      },
    ],
  },
  {
    id: "services",
    label: "Hotel Services",
    items: [
      {
        Icon: UtensilsCrossed,
        label: "Room Service",
        desc: "Available 7am to 11pm. Meals and beverages delivered to your room.",
      },
      {
        Icon: Sparkles,
        label: "In-Room Dining",
        desc: "Curated menu served in your suite or room. Order through reception.",
      },
      {
        Icon: Layers,
        label: "Laundry Service",
        desc: "Same-day laundry and dry cleaning with in-room pickup and delivery.",
      },
    ],
  },
  {
    id: "security",
    label: "Security",
    items: [
      {
        Icon: Camera,
        label: "24-Hour CCTV",
        desc: "Full-property surveillance — entrance, corridors, parking, compound. Footage retained for 30 days.",
      },
      {
        Icon: Lock,
        label: "Smart Door Locks",
        desc: "Keypad entry on all room doors. No key to lose, no lock to pick.",
      },
      {
        Icon: Shield,
        label: "24-Hour Reception",
        desc: "Staffed front desk at all hours. Always someone to assist.",
      },
    ],
  },
  {
    id: "lifestyle",
    label: "Lifestyle",
    items: [
      {
        Icon: Car,
        label: "Two-Wheeler Parking",
        desc: "Covered, secured two-wheeler parking within the compound.",
      },
    ],
  },
];

export default function AmenitiesPage() {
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
                Amenities
              </p>
              <h1
                className="font-display font-normal text-white leading-[0.92]"
                style={{ fontSize: "clamp(52px, 8vw, 88px)", letterSpacing: "0.04em" }}
              >
                Everything
                <br />
                <em style={{ color: "#BFA06A", fontStyle: "italic", fontFamily: "var(--font-body)" }}>included.</em>
              </h1>
            </div>
            <p className="font-body text-white/45 max-w-md">
              No additional fees. No amenities available on request only. Every service
              listed here is standard — operating when you arrive.
            </p>
          </div>
        </div>
      </section>

      <TrustBar />

      {CATEGORIES.map(({ id, label, items }, catIndex) => (
        <section
          key={id}
          className={`py-20 lg:py-24 ${catIndex % 2 === 0 ? "bg-[#FAF8F4]" : "bg-[#F5EFE6]"}`}
        >
          <div className="max-w-[1200px] mx-auto px-6 lg:px-10">
            <SectionReveal>
              <p
                className="font-ui uppercase text-[#BFA06A] mb-2"
                style={{ fontSize: "11px", fontWeight: 300, letterSpacing: "0.22em" }}
              >
                {String(catIndex + 1).padStart(2, "0")}
              </p>
              <h2
                className="font-display font-normal text-[#1A1714] mb-12"
                style={{ fontSize: "clamp(28px, 3vw, 40px)", letterSpacing: "0.06em" }}
              >
                {label}
              </h2>
            </SectionReveal>

            <div className="grid md:grid-cols-2 gap-px bg-[#E8DDD0]">
              {items.map(({ Icon, label: itemLabel, desc }, i) => (
                <SectionReveal key={itemLabel} delay={i * 0.1}>
                  <div
                    className={`${catIndex % 2 === 0 ? "bg-[#FAF8F4]" : "bg-[#F5EFE6]"} p-8 lg:p-10 group`}
                  >
                    <div className="flex items-start gap-5">
                      <div className="w-12 h-12 border border-[#E8DDD0] group-hover:border-[#BFA06A] flex items-center justify-center shrink-0 transition-colors duration-300">
                        <Icon
                          size={20}
                          strokeWidth={1.5}
                          className="text-[#BFA06A]"
                        />
                      </div>
                      <div>
                        <h3
                          className="font-display font-normal text-[#1A1714] mb-2"
                          style={{ fontSize: "20px", letterSpacing: "0.04em" }}
                        >
                          {itemLabel}
                        </h3>
                        <p className="font-body text-sm text-[#7A6E63] leading-relaxed">
                          {desc}
                        </p>
                      </div>
                    </div>
                  </div>
                </SectionReveal>
              ))}
            </div>
          </div>
        </section>
      ))}

      {/* CTA */}
      <section className="py-20 bg-[#1A1714]">
        <div className="max-w-[1200px] mx-auto px-6 lg:px-10">
          <SectionReveal>
            <div className="grid lg:grid-cols-2 gap-10 items-center">
              <div>
                <p
                  className="font-ui uppercase text-[#BFA06A] mb-4"
                  style={{ fontSize: "11px", fontWeight: 300, letterSpacing: "0.22em" }}
                >
                  Ready?
                </p>
                <h2
                  className="font-display font-normal text-white leading-tight"
                  style={{ fontSize: "clamp(28px, 4vw, 48px)", letterSpacing: "0.06em" }}
                >
                  All of this — one address in Kharadi.
                </h2>
              </div>
              <div className="flex flex-col sm:flex-row gap-4">
                <a
                  href={WA_LINK}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 bg-[#BFA06A] hover:bg-[#D4B88A] text-[#1A1714] font-ui font-medium uppercase tracking-[0.18em] text-[11px] px-7 py-4 transition-all duration-200"
                >
                  <MessageCircle size={17} />
                  Book on WhatsApp
                </a>
                <Link
                  href="/rooms"
                  className="flex items-center justify-center gap-2 border border-[#2C2820] hover:border-[#BFA06A] text-white/60 hover:text-white font-ui uppercase tracking-[0.15em] text-[11px] px-7 py-4 transition-all duration-200"
                >
                  View Rooms
                </Link>
              </div>
            </div>
          </SectionReveal>
        </div>
      </section>
    </>
  );
}
