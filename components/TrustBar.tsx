import { Star, Building2, ShieldCheck, MapPin } from "lucide-react";

const STATS = [
  {
    icon: Star,
    value: "4.4★",
    label: "Google Rating",
    sub: "7 verified reviews",
  },
  {
    icon: Building2,
    value: "19",
    label: "Premium Units",
    sub: "Across 4 room types",
  },
  {
    icon: ShieldCheck,
    value: "Ladies",
    label: "Only Property",
    sub: "Exclusively for women",
  },
  {
    icon: MapPin,
    value: "5 min",
    label: "EON IT Park",
    sub: "Prime Kharadi corridor",
  },
];

type Props = {
  dark?: boolean;
};

export default function TrustBar({ dark = false }: Props) {
  return (
    <div
      className={`${
        dark ? "bg-[#1A1714] border-[#2C2820]" : "bg-[#F5EFE6] border-[#E8DDD0]"
      } border-y`}
    >
      <div className="max-w-[1200px] mx-auto px-6 lg:px-10 py-5">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-0 lg:divide-x lg:divide-[#E8DDD0]">
          {STATS.map(({ icon: Icon, value, label, sub }) => (
            <div
              key={label}
              className="flex items-center gap-3 lg:px-8 first:lg:pl-0 last:lg:pr-0"
            >
              <Icon
                size={18}
                strokeWidth={1.5}
                className="text-[#BFA06A] shrink-0"
              />
              <div>
                <div className="flex items-baseline gap-1.5">
                  <span
                    className={`font-cormorant text-xl font-bold leading-none ${
                      dark ? "text-white" : "text-[#1A1714]"
                    }`}
                  >
                    {value}
                  </span>
                  <span
                    className={`font-dm text-xs font-medium ${
                      dark ? "text-[#D4B88A]" : "text-[#2C2820]"
                    }`}
                  >
                    {label}
                  </span>
                </div>
                <p
                  className={`font-dm text-[11px] mt-0.5 ${
                    dark ? "text-[#7A6E63]" : "text-[#7A6E63]"
                  }`}
                >
                  {sub}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
