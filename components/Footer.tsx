import Link from "next/link";
import { MapPin, Phone, MessageCircle } from "lucide-react";

const WA_LINK =
  "https://wa.me/918007799365?text=Hi%2C%20I'm%20interested%20in%20a%20room%20at%20Urban%20Nest";

const ROOM_LINKS = [
  { href: "/rooms/3bhk-suite", label: "3 BHK Suite" },
  { href: "/rooms/2bhk-suite", label: "2 BHK Suite" },
  { href: "/rooms/king-room", label: "King Room with Balcony" },
  { href: "/rooms/deluxe-room", label: "Deluxe Room with Balcony" },
];

const QUICK_LINKS = [
  { href: "/about", label: "About Urban Nest" },
  { href: "/amenities", label: "Amenities" },
  { href: "/gallery", label: "Gallery" },
  { href: "/location", label: "Location & Directions" },
  { href: "/contact", label: "Contact Us" },
];

export default function Footer() {
  return (
    <footer className="bg-[#1A1714] text-white">
      {/* Main footer */}
      <div className="max-w-[1200px] mx-auto px-6 lg:px-10 py-16 lg:py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-12">
          {/* Brand column */}
          <div className="lg:col-span-1">
            <Link href="/" className="flex flex-col leading-none mb-5">
              <span className="font-cormorant text-2xl font-normal text-white tracking-wide">
                Urban Nest
              </span>
              <span className="font-dm text-[10px] tracking-[0.22em] uppercase text-[#BFA06A] mt-0.5">
                Premium Ladies PG
              </span>
            </Link>
            <p className="font-dm text-sm text-[#7A6E63] leading-relaxed mb-6">
              Premium ladies-only PG accommodation in Kharadi, Pune — designed
              for women who work smart and live well.
            </p>
            <div className="flex flex-col gap-3">
              <a
                href={WA_LINK}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 font-dm text-sm text-[#BFA06A] hover:text-[#D4B88A] transition-colors"
              >
                <MessageCircle size={15} strokeWidth={1.5} />
                Chat on WhatsApp
              </a>
              <a
                href="tel:08007799365"
                className="flex items-center gap-2 font-dm text-sm text-[#7A6E63] hover:text-white transition-colors"
              >
                <Phone size={15} strokeWidth={1.5} />
                080077 99365
              </a>
              <div className="flex items-start gap-2 font-dm text-sm text-[#7A6E63]">
                <MapPin size={15} strokeWidth={1.5} className="mt-0.5 shrink-0 text-[#BFA06A]" />
                <span>
                  Plot 16, Durvankur Society,
                  <br />
                  Ashoka Nagar, Mundwa-Kharadi Rd,
                  <br />
                  Pune 411014
                </span>
              </div>
            </div>
          </div>

          {/* Rooms column */}
          <div>
            <h4 className="font-dm text-[11px] tracking-[0.2em] uppercase text-[#BFA06A] mb-5">
              Our Rooms
            </h4>
            <ul className="flex flex-col gap-3">
              {ROOM_LINKS.map(({ href, label }) => (
                <li key={href}>
                  <Link
                    href={href}
                    className="font-dm text-sm text-[#7A6E63] hover:text-white transition-colors"
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Quick links column */}
          <div>
            <h4 className="font-dm text-[11px] tracking-[0.2em] uppercase text-[#BFA06A] mb-5">
              Quick Links
            </h4>
            <ul className="flex flex-col gap-3">
              {QUICK_LINKS.map(({ href, label }) => (
                <li key={href}>
                  <Link
                    href={href}
                    className="font-dm text-sm text-[#7A6E63] hover:text-white transition-colors"
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* CTA column */}
          <div>
            <h4 className="font-dm text-[11px] tracking-[0.2em] uppercase text-[#BFA06A] mb-5">
              Ready to Move In?
            </h4>
            <p className="font-dm text-sm text-[#7A6E63] leading-relaxed mb-6">
              Rooms fill up fast. Message us to check availability — we typically
              respond within minutes.
            </p>
            <a
              href={WA_LINK}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block bg-[#BFA06A] hover:bg-[#D4B88A] text-[#1A1714] font-dm text-sm font-medium px-6 py-3 transition-all duration-200 w-full text-center"
            >
              Enquire on WhatsApp
            </a>
            <a
              href="tel:08007799365"
              className="inline-block mt-3 border border-[#2C2820] hover:border-[#BFA06A] text-[#7A6E63] hover:text-[#BFA06A] font-dm text-sm px-6 py-3 transition-all duration-200 w-full text-center"
            >
              Call 080077 99365
            </a>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-[#2C2820]">
        <div className="max-w-[1200px] mx-auto px-6 lg:px-10 py-5 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="font-dm text-xs text-[#7A6E63]">
            © {new Date().getFullYear()} Urban Nest, Pune. All rights reserved.
          </p>
          <p className="font-dm text-xs text-[#7A6E63]">
            Website by{" "}
            <span className="text-[#BFA06A] font-medium">Vola</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
