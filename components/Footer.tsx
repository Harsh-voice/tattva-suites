import Link from "next/link";

const WA_LINK =
  "https://wa.me/918007799365?text=Hi%2C%20I%20would%20like%20to%20book%20a%20room%20at%20Urban%20Nest.";

const ROOM_LINKS = [
  { href: "/rooms/premier-suite", label: "Premier Suite" },
  { href: "/rooms/executive-suite", label: "Executive Suite" },
  { href: "/rooms/signature-king", label: "Signature King Room" },
  { href: "/rooms/deluxe-balcony", label: "Deluxe Balcony Room" },
];

const QUICK_LINKS = [
  { href: "/about", label: "About Urban Nest" },
  { href: "/amenities", label: "Amenities" },
  { href: "/gallery", label: "Gallery" },
  { href: "/location", label: "Location" },
  { href: "/contact", label: "Contact" },
];

export default function Footer() {
  return (
    <footer className="bg-[#1A1714] text-white">
      <div className="max-w-[1200px] mx-auto px-6 lg:px-10 py-16 lg:py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-12">
          {/* Brand column */}
          <div className="lg:col-span-1">
            <Link href="/" className="flex flex-col leading-none mb-5">
              <span className="font-display text-2xl font-normal text-white tracking-wide" style={{ letterSpacing: "0.04em" }}>
                Urban Nest
              </span>
              <span className="font-ui text-[10px] tracking-[0.22em] uppercase text-[#BFA06A] mt-0.5">
                Boutique Hotel
              </span>
            </Link>
            <p className="font-body text-sm text-[#7A6E63] leading-relaxed mb-6" style={{ fontStyle: "italic" }}>
              Boutique hotel and serviced apartments in Kharadi, Pune — designed
              for professionals who expect more than a standard stay.
            </p>

            {/* Book Direct Block */}
            <div className="mt-6 pt-6 border-t border-[#2C2820]">
              <p className="font-ui text-[10px] tracking-[0.22em] uppercase text-[#BFA06A] mb-4">
                Book Direct
              </p>
              <a
                href={WA_LINK}
                target="_blank"
                rel="noopener noreferrer"
                className="font-display text-white hover:text-[#BFA06A] transition-colors block mb-3"
                style={{ fontSize: "18px", fontWeight: 400, letterSpacing: "0.04em" }}
              >
                +91 80077 99365
              </a>
              <p className="font-body text-[13px] text-[#7A6E63] leading-relaxed mb-3" style={{ fontStyle: "italic" }}>
                Plot 16, Durvankur Society, Ashoka Nagar,
                Mundwa-Kharadi Road, Pune 411014
              </p>
              <a
                href="https://maps.google.com/?q=18.5482,73.9416"
                target="_blank"
                rel="noopener noreferrer"
                className="font-ui text-[11px] tracking-[0.15em] uppercase text-[#BFA06A] hover:text-[#D4B88A] transition-colors"
              >
                Get Directions
              </a>
            </div>
          </div>

          {/* Rooms column */}
          <div>
            <h4 className="font-ui text-[11px] tracking-[0.2em] uppercase text-[#BFA06A] mb-5">
              Our Rooms
            </h4>
            <ul className="flex flex-col gap-3">
              {ROOM_LINKS.map(({ href, label }) => (
                <li key={href}>
                  <Link
                    href={href}
                    className="font-ui text-sm text-[#7A6E63] hover:text-white transition-colors tracking-[0.08em]"
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Quick links column */}
          <div>
            <h4 className="font-ui text-[11px] tracking-[0.2em] uppercase text-[#BFA06A] mb-5">
              Quick Links
            </h4>
            <ul className="flex flex-col gap-3">
              {QUICK_LINKS.map(({ href, label }) => (
                <li key={href}>
                  <Link
                    href={href}
                    className="font-ui text-sm text-[#7A6E63] hover:text-white transition-colors tracking-[0.08em]"
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* CTA column */}
          <div>
            <h4 className="font-ui text-[11px] tracking-[0.2em] uppercase text-[#BFA06A] mb-5">
              Reserve Your Stay
            </h4>
            <p className="font-body text-sm text-[#7A6E63] leading-relaxed mb-6">
              Rooms fill quickly during corporate onboarding season. Contact us
              to confirm availability — we respond within minutes.
            </p>
            <a
              href={WA_LINK}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block bg-[#BFA06A] hover:bg-[#D4B88A] text-[#1A1714] font-ui text-[11px] uppercase tracking-[0.18em] font-medium px-6 py-3 transition-all duration-200 w-full text-center"
              style={{ borderRadius: 0 }}
            >
              Book on WhatsApp
            </a>
            <a
              href="tel:08007799365"
              className="inline-block mt-3 border border-[#2C2820] hover:border-[#BFA06A] text-[#7A6E63] hover:text-[#BFA06A] font-ui text-[11px] uppercase tracking-[0.15em] px-6 py-3 transition-all duration-200 w-full text-center"
            >
              Call 080077 99365
            </a>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-[#2C2820]">
        <div className="max-w-[1200px] mx-auto px-6 lg:px-10 py-5 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="font-ui text-xs text-[#7A6E63] tracking-[0.08em]">
            {new Date().getFullYear()} Urban Nest, Pune. All rights reserved.
          </p>
          <p className="font-ui text-xs text-[#7A6E63] tracking-[0.08em]">
            Website by{" "}
            <span className="text-[#BFA06A]">Vola</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
