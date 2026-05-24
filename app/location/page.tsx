import type { Metadata } from "next";
import { MessageCircle } from "lucide-react";
import TrustBar from "@/components/TrustBar";
import SectionReveal from "@/components/SectionReveal";

export const metadata: Metadata = {
  title: "Location & Directions",
  description:
    "Urban Nest is located on Mundwa-Kharadi Road, Pune — 5 min from EON IT Park, 6 min from WTC Kharadi. Boutique hotel in the heart of Kharadi IT corridor.",
  keywords: [
    "boutique hotel Kharadi Pune location",
    "hotel near EON IT Park directions",
    "Mundwa Kharadi Road hotel",
    "corporate stay Kharadi",
  ],
};

const WA_LINK =
  "https://wa.me/918007799365?text=Hi%2C%20I%20would%20like%20to%20book%20a%20room%20at%20Urban%20Nest.";

const NEARBY = [
  { landmark: "EON IT Park", distance: "4 min" },
  { landmark: "Zensar Technologies", distance: "6 min" },
  { landmark: "Pune International Airport", distance: "25 min" },
  { landmark: "Phoenix Marketcity", distance: "10 min" },
  { landmark: "Pune Railway Station", distance: "20 min" },
];

const DIRECTIONS = [
  {
    from: "Hinjewadi IT Hub",
    steps: "Take NH48, exit at Wakad, Nagar Road toward Kharadi Bridge, then Mundwa-Kharadi Road. Shell Petrol Pump on your right — we are 50m behind it.",
    duration: "25 min",
  },
  {
    from: "Magarpatta City",
    steps: "Exit Magarpatta, NIBM Road, Hadapsar, Bhekrai Nagar, Mundwa-Kharadi Road. Look for Shell Pump on the left.",
    duration: "15 min",
  },
  {
    from: "Viman Nagar / Airport",
    steps: "Airport Road, Nagar Road, Wadgaon Sheri, Kharadi, Mundwa-Kharadi Road. Shell Petrol Pump visible on the left.",
    duration: "12 min",
  },
];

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
          <p
            className="font-ui uppercase text-[#BFA06A] mb-6"
            style={{ fontSize: "11px", fontWeight: 300, letterSpacing: "0.28em" }}
          >
            Location
          </p>
          <h1
            className="font-display font-normal text-white leading-[0.92] mb-8 max-w-2xl"
            style={{ fontSize: "clamp(52px, 8vw, 88px)", letterSpacing: "0.04em" }}
          >
            Five minutes from where Pune works.
          </h1>
          <p className="font-body text-white/50">
            Plot 16, Durvankur Society, Ashoka Nagar,
            Near Shell Petrol Pump, Mundwa-Kharadi Road, Pune 411014
          </p>
        </div>
      </section>

      <TrustBar />

      {/* Map + Nearby */}
      <section className="py-24 lg:py-32 bg-[#FAF8F4]">
        <div className="max-w-[1200px] mx-auto px-6 lg:px-10">
          <div className="grid lg:grid-cols-[1fr_380px] gap-16 items-start">
            {/* Left — map */}
            <SectionReveal direction="left">
              <p
                className="font-ui uppercase text-[#BFA06A] mb-6"
                style={{ fontSize: "11px", fontWeight: 300, letterSpacing: "0.22em" }}
              >
                Map
              </p>
              <div className="aspect-[4/3] border border-[#E8DDD0] relative overflow-hidden">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3782.3!2d73.9416!3d18.5482!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMTjCsDMyJzUzLjUiTiA3M8KwNTYnMjkuOCJF!5e0!3m2!1sen!2sin!4v1234567890"
                  width="100%"
                  height="100%"
                  style={{ border: 0, position: "absolute", inset: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Urban Nest location map"
                />
              </div>
              <a
                href="https://maps.google.com/?q=18.5482,73.9416"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block font-ui text-[11px] uppercase tracking-[0.15em] text-[#BFA06A] hover:text-[#D4B88A] transition-colors mt-4"
              >
                Open in Google Maps
              </a>
            </SectionReveal>

            {/* Right — nearby list */}
            <SectionReveal direction="right" delay={0.15}>
              <p
                className="font-ui uppercase text-[#BFA06A] mb-6"
                style={{ fontSize: "11px", fontWeight: 300, letterSpacing: "0.22em" }}
              >
                Nearby
              </p>
              <ul>
                {NEARBY.map(({ landmark, distance }, i) => (
                  <li key={landmark} className="flex items-center justify-between py-4" style={{
                    borderBottom: i < NEARBY.length - 1 ? "1px dotted rgba(191,160,106,0.20)" : "none"
                  }}>
                    <span className="font-body text-[#2C2820]" style={{ fontSize: "15px" }}>
                      {landmark}
                    </span>
                    <span
                      className="font-ui uppercase text-[#BFA06A]"
                      style={{ fontSize: "11px", fontWeight: 300, letterSpacing: "0.18em" }}
                    >
                      {distance}
                    </span>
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
            <p
              className="font-ui uppercase text-[#BFA06A] mb-4"
              style={{ fontSize: "11px", fontWeight: 300, letterSpacing: "0.22em" }}
            >
              Directions
            </p>
            <h2
              className="font-display font-normal text-white mb-12"
              style={{ fontSize: "clamp(32px, 4vw, 52px)", letterSpacing: "0.06em" }}
            >
              Getting here.
            </h2>
          </SectionReveal>

          <div className="grid md:grid-cols-3 gap-px bg-[#2C2820]">
            {DIRECTIONS.map(({ from, steps, duration }, i) => (
              <SectionReveal key={from} delay={i * 0.12}>
                <div className="bg-[#1A1714] p-8 h-full">
                  <div className="flex items-start justify-between gap-3 mb-5">
                    <p
                      className="font-display font-normal text-white"
                      style={{ fontSize: "20px", letterSpacing: "0.04em" }}
                    >
                      {from}
                    </p>
                    <span
                      className="font-ui uppercase text-[#BFA06A] bg-[#2C2820] px-2.5 py-1 whitespace-nowrap shrink-0"
                      style={{ fontSize: "10px", letterSpacing: "0.15em" }}
                    >
                      {duration}
                    </span>
                  </div>
                  <p className="font-body text-sm text-[#7A6E63] leading-relaxed">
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
              <p
                className="font-ui uppercase text-[#BFA06A] mb-5"
                style={{ fontSize: "11px", fontWeight: 300, letterSpacing: "0.22em" }}
              >
                Why Kharadi?
              </p>
              <h2
                className="font-display font-normal text-[#1A1714] leading-tight mb-8"
                style={{ fontSize: "clamp(32px, 4vw, 52px)", letterSpacing: "0.06em" }}
              >
                Pune&apos;s fastest-growing IT corridor.
              </h2>
              <div className="space-y-5 font-body text-[#7A6E63] leading-relaxed">
                <p>
                  EON IT Park alone houses over 150 tech companies. WTC Kharadi brought
                  Fortune 500 names to the neighbourhood. The infrastructure that followed
                  — wide roads, hospitals, supermarkets, cafes — made it one of Pune&apos;s
                  most self-contained business districts.
                </p>
                <p>
                  Choosing to stay in Kharadi means a shorter commute, more evening time,
                  and a neighbourhood that continues to grow in both amenity and value.
                  The Pune airport is 4.2 km from our door.
                </p>
              </div>
            </SectionReveal>

            <SectionReveal direction="right" delay={0.15}>
              <div className="space-y-0">
                {[
                  { label: "Tech companies in EON IT Park", value: "150+" },
                  { label: "Distance to Pune Airport", value: "4.2 km" },
                  { label: "WTC Kharadi from our door", value: "2.4 km" },
                  { label: "Hospitals within 2 km", value: "3" },
                  { label: "Daily commuters to Kharadi", value: "50,000+" },
                ].map(({ label, value }) => (
                  <div
                    key={label}
                    className="flex items-center justify-between py-5 border-b border-[#F0E8DE] last:border-0"
                  >
                    <span className="font-body text-sm text-[#7A6E63]">{label}</span>
                    <span
                      className="font-display font-normal text-[#BFA06A]"
                      style={{ fontSize: "24px", letterSpacing: "0.04em" }}
                    >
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
            <p
              className="font-display font-normal text-[#1A1714]"
              style={{ fontSize: "24px", letterSpacing: "0.04em" }}
            >
              Come see it for yourself.
            </p>
            <p className="font-body text-sm text-[#7A6E63] mt-1" style={{ fontStyle: "italic" }}>
              Contact us to schedule a room visit
            </p>
          </SectionReveal>
          <SectionReveal delay={0.1}>
            <a
              href={WA_LINK}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 bg-[#BFA06A] hover:bg-[#D4B88A] text-[#1A1714] font-ui font-medium uppercase tracking-[0.18em] text-[11px] px-7 py-4 transition-all duration-200"
            >
              <MessageCircle size={17} />
              Book on WhatsApp
            </a>
          </SectionReveal>
        </div>
      </section>
    </>
  );
}
