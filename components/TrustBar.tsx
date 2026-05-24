const STATS = [
  {
    value: "4.4",
    suffix: "★",
    label: "Google Rating",
    sub: "Verified reviews",
  },
  {
    value: "100%",
    suffix: "",
    label: "Ladies Only",
    sub: "Exclusively for women",
  },
  {
    value: "5",
    suffix: " min",
    label: "EON IT Park",
    sub: "Prime Kharadi corridor",
  },
  {
    value: "24",
    suffix: "/7",
    label: "Security",
    sub: "CCTV & smart locks",
  },
];

type Props = {
  dark?: boolean;
};

export default function TrustBar({ dark = false }: Props) {
  return (
    <div
      style={{
        backgroundColor: dark ? "#0F0D0B" : "#F5EFE6",
        borderTop: `1px solid ${dark ? "rgba(191,160,106,0.30)" : "rgba(191,160,106,0.35)"}`,
        borderBottom: `1px solid ${dark ? "rgba(191,160,106,0.10)" : "rgba(191,160,106,0.15)"}`,
      }}
    >
      <div className="max-w-[1200px] mx-auto px-6 lg:px-10 py-10 lg:py-14">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-y-10 gap-x-0">
          {STATS.map(({ value, suffix, label, sub }, idx) => (
            <div
              key={label}
              className="relative flex flex-col items-center text-center px-4 lg:px-8"
            >
              {/* Vertical gold divider — right side on all but last */}
              {idx < STATS.length - 1 && (
                <div
                  className="absolute right-0 top-1/2 -translate-y-1/2 hidden lg:block"
                  style={{
                    width: "1px",
                    height: "56px",
                    background: dark
                      ? "rgba(191,160,106,0.20)"
                      : "rgba(191,160,106,0.28)",
                  }}
                />
              )}
              {/* Big number */}
              <p
                className="font-number leading-none mb-2"
                style={{
                  fontSize: "44px",
                  color: "#BFA06A",
                  fontWeight: 300,
                  letterSpacing: "-0.02em",
                }}
              >
                {value}
                {suffix && (
                  <span className="font-number" style={{ fontSize: "22px", color: "#BFA06A", fontWeight: 300 }}>
                    {suffix}
                  </span>
                )}
              </p>
              {/* Label */}
              <p
                className="font-dm uppercase tracking-[0.22em]"
                style={{
                  fontSize: "9px",
                  color: dark ? "rgba(255,255,255,0.45)" : "rgba(26,23,20,0.55)",
                  fontWeight: 500,
                  marginBottom: "4px",
                }}
              >
                {label}
              </p>
              {/* Sub */}
              <p
                className="font-dm"
                style={{
                  fontSize: "11px",
                  color: dark ? "rgba(255,255,255,0.22)" : "rgba(44,40,32,0.38)",
                  fontWeight: 300,
                }}
              >
                {sub}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
