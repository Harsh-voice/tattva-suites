import SectionReveal from "@/components/SectionReveal";

const SERVICES = [
  {
    name: "Daily Housekeeping",
    desc: "Professional room service every morning, fresh linen on request.",
  },
  {
    name: "Room Service",
    desc: "Available 7am to 11pm — meals and beverages delivered to your room.",
  },
  {
    name: "Laundry & Dry Cleaning",
    desc: "Same-day laundry and dry cleaning with doorstep pickup.",
  },
  {
    name: "In-Room Dining",
    desc: "Curated menu served in your suite or room at your schedule.",
  },
  {
    name: "24-Hour Reception",
    desc: "Staffed front desk around the clock for any request or assistance.",
  },
  {
    name: "High-Speed WiFi All Areas",
    desc: "Dedicated fibre connection — 100 Mbps, no shared bandwidth.",
  },
];

export default function HotelServicesSection() {
  return (
    <section className="bg-[#1A1714] py-24 lg:py-36">
      <div className="max-w-[1200px] mx-auto px-6 lg:px-10">
        <SectionReveal>
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-16">
            <div>
              <p
                className="font-ui uppercase text-[#BFA06A] mb-4"
                style={{ fontSize: "11px", fontWeight: 300, letterSpacing: "0.22em" }}
              >
                Hotel Services
              </p>
              <h2
                className="font-display text-white"
                style={{ fontSize: "clamp(36px, 4vw, 52px)", fontWeight: 400, letterSpacing: "0.06em" }}
              >
                Every stay, fully serviced.
              </h2>
            </div>
          </div>
        </SectionReveal>

        {/* 3×2 grid with horizontal gold rule between rows */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-0">
          {SERVICES.map((service, i) => (
            <SectionReveal key={service.name} delay={i * 0.08}>
              <div
                className="px-8 py-10"
                style={{
                  borderBottom:
                    i < 3
                      ? "1px solid rgba(191,160,106,0.20)"
                      : "none",
                }}
              >
                <p
                  className="font-display text-[#FAF8F4] mb-3"
                  style={{ fontSize: "15px", fontWeight: 400, letterSpacing: "0.08em" }}
                >
                  {service.name}
                </p>
                <p
                  className="font-body"
                  style={{
                    fontSize: "14px",
                    color: "#9a9186",
                    fontStyle: "italic",
                    fontWeight: 400,
                    lineHeight: "1.6",
                  }}
                >
                  {service.desc}
                </p>
              </div>
            </SectionReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
