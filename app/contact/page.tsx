"use client";

import { useState } from "react";
import Link from "next/link";
import { MessageCircle, Phone, MapPin, ArrowRight } from "lucide-react";
import TrustBar from "@/components/TrustBar";
import SectionReveal from "@/components/SectionReveal";

const WA_LINK =
  "https://wa.me/918007799365?text=Hi%2C%20I'm%20interested%20in%20a%20room%20at%20Urban%20Nest";

const FAQ = [
  {
    q: "How quickly do you respond to enquiries?",
    a: "Typically within 30 minutes during daylight hours via WhatsApp. Phone calls are answered immediately during 9 AM – 9 PM.",
  },
  {
    q: "Can I visit without an appointment?",
    a: "We recommend scheduling via WhatsApp so we can ensure the property manager is available to show you around properly — 15 minutes' notice is usually enough.",
  },
  {
    q: "Do you offer virtual tours for outstation applicants?",
    a: "Yes. WhatsApp us and we'll do a live video walkthrough of whichever room type you're considering.",
  },
  {
    q: "What documents are needed to move in?",
    a: "Aadhar card, one recent passport photo, and employment ID or offer letter. Agreement is signed on the day of move-in.",
  },
  {
    q: "Is there a security deposit?",
    a: "Yes — 2 months' rent as a refundable security deposit, returned within 15 days of vacating with no outstanding dues.",
  },
];

export default function ContactPage() {
  const [form, setForm] = useState({
    name: "",
    phone: "",
    room: "",
    message: "",
  });

  const handleWA = (e: React.FormEvent) => {
    e.preventDefault();
    const text = `Hi, I'm ${form.name}. I'm interested in a ${form.room || "room"} at Urban Nest. ${form.message ? form.message + " " : ""}My number: ${form.phone}`;
    window.open(
      `https://wa.me/918007799365?text=${encodeURIComponent(text)}`,
      "_blank"
    );
  };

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
          <p className="font-dm text-[11px] tracking-[0.28em] uppercase text-[#BFA06A] mb-6">
            Contact
          </p>
          <h1 className="font-cormorant text-5xl lg:text-7xl font-normal text-white leading-[0.92] mb-6 max-w-2xl">
            Let&apos;s find the right room for you.
          </h1>
          <p className="font-dm text-base text-white/45 max-w-lg">
            Fill in the form below and we&apos;ll connect you on WhatsApp — or just
            message us directly.
          </p>
        </div>
      </section>

      <TrustBar />

      {/* Form + Details */}
      <section className="py-24 lg:py-32 bg-[#FAF8F4]">
        <div className="max-w-[1200px] mx-auto px-6 lg:px-10">
          <div className="grid lg:grid-cols-[1fr_360px] gap-16">
            {/* Form */}
            <SectionReveal>
              <p className="font-dm text-[11px] tracking-[0.2em] uppercase text-[#BFA06A] mb-7">
                Send an Enquiry
              </p>
              <form onSubmit={handleWA} className="space-y-5">
                <div className="grid sm:grid-cols-2 gap-5">
                  <div>
                    <label className="font-dm text-xs text-[#7A6E63] tracking-wide uppercase block mb-2">
                      Your Name *
                    </label>
                    <input
                      required
                      type="text"
                      placeholder="First & last name"
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      className="w-full bg-white border border-[#E8DDD0] focus:border-[#BFA06A] outline-none px-4 py-3.5 font-dm text-sm text-[#2C2820] placeholder:text-[#C5BDB6] transition-colors"
                    />
                  </div>
                  <div>
                    <label className="font-dm text-xs text-[#7A6E63] tracking-wide uppercase block mb-2">
                      Phone Number *
                    </label>
                    <input
                      required
                      type="tel"
                      placeholder="10-digit mobile number"
                      value={form.phone}
                      onChange={(e) => setForm({ ...form, phone: e.target.value })}
                      className="w-full bg-white border border-[#E8DDD0] focus:border-[#BFA06A] outline-none px-4 py-3.5 font-dm text-sm text-[#2C2820] placeholder:text-[#C5BDB6] transition-colors"
                    />
                  </div>
                </div>

                <div>
                  <label className="font-dm text-xs text-[#7A6E63] tracking-wide uppercase block mb-2">
                    Room Type Interested In
                  </label>
                  <select
                    value={form.room}
                    onChange={(e) => setForm({ ...form, room: e.target.value })}
                    className="w-full bg-white border border-[#E8DDD0] focus:border-[#BFA06A] outline-none px-4 py-3.5 font-dm text-sm text-[#2C2820] transition-colors appearance-none"
                  >
                    <option value="">Select a room type</option>
                    <option value="3 BHK Suite">3 BHK Suite (Most Spacious)</option>
                    <option value="2 BHK Suite">2 BHK Suite (Best Seller)</option>
                    <option value="King Room with Balcony">
                      King Room with Balcony
                    </option>
                    <option value="Deluxe Room with Balcony">
                      Deluxe Room with Balcony (Best Value)
                    </option>
                    <option value="Not sure yet">Not sure yet</option>
                  </select>
                </div>

                <div>
                  <label className="font-dm text-xs text-[#7A6E63] tracking-wide uppercase block mb-2">
                    Message (Optional)
                  </label>
                  <textarea
                    rows={4}
                    placeholder="Expected move-in date, any questions..."
                    value={form.message}
                    onChange={(e) =>
                      setForm({ ...form, message: e.target.value })
                    }
                    className="w-full bg-white border border-[#E8DDD0] focus:border-[#BFA06A] outline-none px-4 py-3.5 font-dm text-sm text-[#2C2820] placeholder:text-[#C5BDB6] transition-colors resize-none"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full flex items-center justify-center gap-2 bg-[#BFA06A] hover:bg-[#D4B88A] text-[#1A1714] font-dm font-medium py-4 transition-all duration-200 hover:shadow-md active:scale-[0.99]"
                >
                  <MessageCircle size={17} />
                  Send via WhatsApp
                </button>
                <p className="font-dm text-xs text-[#7A6E63] text-center">
                  This opens WhatsApp with your message pre-filled — we respond
                  within 30 minutes.
                </p>
              </form>
            </SectionReveal>

            {/* Contact Details */}
            <SectionReveal direction="right" delay={0.15}>
              <div className="space-y-10">
                <div>
                  <p className="font-dm text-[11px] tracking-[0.2em] uppercase text-[#BFA06A] mb-5">
                    Direct Contact
                  </p>
                  <div className="space-y-5">
                    <a
                      href={WA_LINK}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-start gap-4 group"
                    >
                      <div className="w-10 h-10 border border-[#E8DDD0] group-hover:border-[#BFA06A] flex items-center justify-center shrink-0 transition-colors">
                        <MessageCircle
                          size={16}
                          strokeWidth={1.5}
                          className="text-[#BFA06A]"
                        />
                      </div>
                      <div>
                        <p className="font-dm text-sm font-medium text-[#2C2820] group-hover:text-[#BFA06A] transition-colors">
                          WhatsApp
                        </p>
                        <p className="font-dm text-xs text-[#7A6E63]">
                          +91 80077 99365 · Fastest response
                        </p>
                      </div>
                    </a>

                    <a
                      href="tel:08007799365"
                      className="flex items-start gap-4 group"
                    >
                      <div className="w-10 h-10 border border-[#E8DDD0] group-hover:border-[#BFA06A] flex items-center justify-center shrink-0 transition-colors">
                        <Phone
                          size={16}
                          strokeWidth={1.5}
                          className="text-[#BFA06A]"
                        />
                      </div>
                      <div>
                        <p className="font-dm text-sm font-medium text-[#2C2820] group-hover:text-[#BFA06A] transition-colors">
                          080077 99365
                        </p>
                        <p className="font-dm text-xs text-[#7A6E63]">
                          9 AM – 9 PM · Mon–Sat
                        </p>
                      </div>
                    </a>

                    <div className="flex items-start gap-4">
                      <div className="w-10 h-10 border border-[#E8DDD0] flex items-center justify-center shrink-0">
                        <MapPin
                          size={16}
                          strokeWidth={1.5}
                          className="text-[#BFA06A]"
                        />
                      </div>
                      <div>
                        <p className="font-dm text-sm font-medium text-[#2C2820]">
                          Urban Nest
                        </p>
                        <p className="font-dm text-xs text-[#7A6E63] leading-relaxed">
                          Plot 16, Durvankur Society,
                          <br />
                          Ashoka Nagar, Near Shell Petrol Pump,
                          <br />
                          Mundwa-Kharadi Road, Pune 411014
                        </p>
                        <Link
                          href="/location"
                          className="inline-flex items-center gap-1 font-dm text-xs text-[#BFA06A] hover:text-[#D4B88A] transition-colors mt-1.5"
                        >
                          Get directions
                          <ArrowRight size={11} />
                        </Link>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="bg-[#F5EFE6] border border-[#E8DDD0] p-6">
                  <p className="font-dm text-[10px] tracking-[0.2em] uppercase text-[#BFA06A] mb-3">
                    Response Time
                  </p>
                  <p className="font-cormorant text-xl font-normal text-[#1A1714] mb-2">
                    Within 30 minutes.
                  </p>
                  <p className="font-dm text-xs text-[#7A6E63] leading-relaxed">
                    WhatsApp enquiries during 8 AM – 10 PM. We don&apos;t use bots
                    — you&apos;ll speak to a real person.
                  </p>
                </div>
              </div>
            </SectionReveal>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-24 lg:py-28 bg-[#F5EFE6]">
        <div className="max-w-[800px] mx-auto px-6 lg:px-10">
          <SectionReveal>
            <p className="font-dm text-[11px] tracking-[0.2em] uppercase text-[#BFA06A] mb-4">
              FAQ
            </p>
            <h2 className="font-cormorant text-4xl font-normal text-[#1A1714] mb-12">
              Common questions.
            </h2>
          </SectionReveal>

          <div>
            {FAQ.map(({ q, a }, i) => (
              <SectionReveal key={q} delay={i * 0.08}>
                <div className="py-6 border-b border-[#E8DDD0] last:border-0">
                  <p className="font-cormorant text-xl font-normal text-[#1A1714] mb-2">
                    {q}
                  </p>
                  <p className="font-dm text-sm text-[#7A6E63] leading-relaxed">
                    {a}
                  </p>
                </div>
              </SectionReveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
