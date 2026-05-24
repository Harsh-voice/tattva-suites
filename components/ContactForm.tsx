"use client";

import { useState } from "react";
import SectionReveal from "@/components/SectionReveal";

const WA_LINK = "https://wa.me/918007799365?text=";

const ROOM_OPTIONS = [
  "Deluxe Balcony Room",
  "Signature King Room",
  "Executive Suite",
  "Premier Suite",
];

export default function ContactForm() {
  const [form, setForm] = useState({
    name: "",
    phone: "",
    email: "",
    checkIn: "",
    checkOut: "",
    room: "",
    requests: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const lines = [
      `Name: ${form.name}`,
      `Phone: ${form.phone}`,
      form.email ? `Email: ${form.email}` : null,
      form.checkIn ? `Check-in: ${form.checkIn}` : null,
      form.checkOut ? `Check-out: ${form.checkOut}` : null,
      form.room ? `Room Type: ${form.room}` : null,
      form.requests ? `Special Requests: ${form.requests}` : null,
    ].filter(Boolean);
    const msg = `Hi, I would like to book a room at Urban Nest.\n\n${lines.join("\n")}`;
    window.open(WA_LINK + encodeURIComponent(msg), "_blank");
  };

  const inputClass =
    "w-full bg-white border border-[#E8DDD0] focus:border-[#BFA06A] outline-none px-4 py-3.5 font-ui text-sm text-[#2C2820] placeholder:text-[#C5BDB6] transition-colors tracking-[0.08em]";

  return (
    <SectionReveal>
      <p
        className="font-ui uppercase text-[#BFA06A] mb-7"
        style={{ fontSize: "11px", fontWeight: 300, letterSpacing: "0.22em" }}
      >
        Booking Enquiry
      </p>
      <form onSubmit={handleSubmit} className="space-y-5">
        <div className="grid sm:grid-cols-2 gap-5">
          <div>
            <label className="font-ui text-xs text-[#7A6E63] tracking-[0.15em] uppercase block mb-2">
              Name *
            </label>
            <input
              required
              type="text"
              placeholder="Full name"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              className={inputClass}
            />
          </div>
          <div>
            <label className="font-ui text-xs text-[#7A6E63] tracking-[0.15em] uppercase block mb-2">
              Phone *
            </label>
            <input
              required
              type="tel"
              placeholder="Mobile number"
              value={form.phone}
              onChange={(e) => setForm({ ...form, phone: e.target.value })}
              className={inputClass}
            />
          </div>
        </div>

        <div>
          <label className="font-ui text-xs text-[#7A6E63] tracking-[0.15em] uppercase block mb-2">
            Email
          </label>
          <input
            type="email"
            placeholder="Optional"
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            className={inputClass}
          />
        </div>

        <div className="grid sm:grid-cols-2 gap-5">
          <div>
            <label className="font-ui text-xs text-[#7A6E63] tracking-[0.15em] uppercase block mb-2">
              Check-in Date
            </label>
            <input
              type="date"
              value={form.checkIn}
              onChange={(e) => setForm({ ...form, checkIn: e.target.value })}
              className={inputClass}
            />
          </div>
          <div>
            <label className="font-ui text-xs text-[#7A6E63] tracking-[0.15em] uppercase block mb-2">
              Check-out Date
            </label>
            <input
              type="date"
              value={form.checkOut}
              onChange={(e) => setForm({ ...form, checkOut: e.target.value })}
              className={inputClass}
            />
          </div>
        </div>

        <div>
          <label className="font-ui text-xs text-[#7A6E63] tracking-[0.15em] uppercase block mb-2">
            Room Type
          </label>
          <select
            value={form.room}
            onChange={(e) => setForm({ ...form, room: e.target.value })}
            className={`${inputClass} appearance-none`}
          >
            <option value="">Select a room type</option>
            {ROOM_OPTIONS.map((r) => (
              <option key={r} value={r}>{r}</option>
            ))}
            <option value="Not sure yet">Not sure yet</option>
          </select>
        </div>

        <div>
          <label className="font-ui text-xs text-[#7A6E63] tracking-[0.15em] uppercase block mb-2">
            Special Requests
          </label>
          <textarea
            rows={4}
            placeholder="Early check-in, dietary requirements, any questions..."
            value={form.requests}
            onChange={(e) => setForm({ ...form, requests: e.target.value })}
            className={`${inputClass} resize-none`}
          />
        </div>

        <button
          type="submit"
          className="w-full flex items-center justify-center gap-2 bg-[#BFA06A] hover:bg-[#D4B88A] text-[#1A1714] font-ui font-medium uppercase tracking-[0.18em] text-[12px] py-4 transition-all duration-200 hover:shadow-md active:scale-[0.99]"
        >
          Send via WhatsApp
        </button>
        <p className="font-body text-xs text-[#7A6E63] text-center" style={{ fontStyle: "italic" }}>
          This opens WhatsApp with your details pre-filled. We respond within 30 minutes.
        </p>
      </form>
    </SectionReveal>
  );
}
