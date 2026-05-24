import type { Metadata } from "next";
import TrustBar from "@/components/TrustBar";
import SectionReveal from "@/components/SectionReveal";
import ContactForm from "@/components/ContactForm";

export const metadata: Metadata = {
  title: "Contact & Book",
  description:
    "Book a room at Urban Nest boutique hotel, Kharadi Pune. Contact us via WhatsApp, phone, or our booking form. From Rs. 2,800 per night. 5 minutes from EON IT Park.",
  keywords: [
    "book hotel Kharadi Pune",
    "contact boutique hotel Kharadi",
    "service apartments Kharadi booking",
    "corporate stay Kharadi",
  ],
};

const WA_LINK = "https://wa.me/918007799365?text=Hi%2C%20I%20would%20like%20to%20book%20a%20room%20at%20Urban%20Nest.";

export default function ContactPage() {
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
            Contact
          </p>
          <h1
            className="font-display font-normal text-white leading-[0.92] mb-6 max-w-2xl"
            style={{ fontSize: "clamp(52px, 8vw, 88px)", letterSpacing: "0.04em" }}
          >
            Reserve your stay.
          </h1>
          <p className="font-body text-white/45 max-w-lg">
            Fill in the form below and we will connect you on WhatsApp to confirm availability and rates.
          </p>
        </div>
      </section>

      <TrustBar />

      {/* Form + Details */}
      <section className="py-24 lg:py-32 bg-[#FAF8F4]">
        <div className="max-w-[1200px] mx-auto px-6 lg:px-10">
          <div className="grid lg:grid-cols-[1fr_360px] gap-16">
            {/* Client form */}
            <ContactForm />

            {/* Contact Details */}
            <SectionReveal direction="right" delay={0.15}>
              <div className="space-y-10">
                <div>
                  <p
                    className="font-ui uppercase text-[#BFA06A] mb-5"
                    style={{ fontSize: "11px", fontWeight: 300, letterSpacing: "0.22em" }}
                  >
                    Direct Contact
                  </p>
                  <div className="space-y-6">
                    <a
                      href={WA_LINK}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="block"
                    >
                      <p className="font-ui text-sm font-medium text-[#2C2820] hover:text-[#BFA06A] transition-colors tracking-[0.1em] uppercase">
                        WhatsApp
                      </p>
                      <p className="font-body text-xs text-[#7A6E63]" style={{ fontStyle: "italic" }}>
                        +91 80077 99365 — fastest response
                      </p>
                    </a>

                    <a href="tel:08007799365" className="block">
                      <p className="font-ui text-sm font-medium text-[#2C2820] hover:text-[#BFA06A] transition-colors tracking-[0.1em] uppercase">
                        080077 99365
                      </p>
                      <p className="font-body text-xs text-[#7A6E63]" style={{ fontStyle: "italic" }}>
                        9am to 9pm, Monday to Saturday
                      </p>
                    </a>

                    <div>
                      <p className="font-ui text-sm font-medium text-[#2C2820] tracking-[0.1em] uppercase">
                        Urban Nest
                      </p>
                      <p className="font-body text-xs text-[#7A6E63] leading-relaxed mt-1" style={{ fontStyle: "italic" }}>
                        Plot 16, Durvankur Society,
                        <br />
                        Ashoka Nagar, Near Shell Petrol Pump,
                        <br />
                        Mundwa-Kharadi Road, Pune 411014
                      </p>
                    </div>
                  </div>
                </div>

                <div className="bg-[#F5EFE6] border border-[#E8DDD0] p-6">
                  <p
                    className="font-ui uppercase text-[#BFA06A] mb-3"
                    style={{ fontSize: "10px", fontWeight: 300, letterSpacing: "0.22em" }}
                  >
                    Response Time
                  </p>
                  <p
                    className="font-display font-normal text-[#1A1714] mb-2"
                    style={{ fontSize: "20px", letterSpacing: "0.04em" }}
                  >
                    Within 30 minutes.
                  </p>
                  <p className="font-body text-xs text-[#7A6E63] leading-relaxed" style={{ fontStyle: "italic" }}>
                    WhatsApp enquiries during 8am to 10pm. You will speak to a real person.
                  </p>
                </div>
              </div>
            </SectionReveal>
          </div>
        </div>
      </section>
    </>
  );
}
