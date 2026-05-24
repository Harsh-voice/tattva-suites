const STATS = [
  {
    value: "4.4",
    suffix: " / 5",
    label: "Google Rating",
    sub: "Verified reviews",
  },
  {
    value: "19",
    suffix: "+",
    label: "Serviced Units",
    sub: "Suites and rooms",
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
    label: "Reception",
    sub: "Always available",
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
              <p
                className="font-display leading-none mb-2"
                style={{
                  fontSize: "44px",
                  color: "#BFA06A",
                  fontWeight: 400,
                  letterSpacing: "0.04em",
                }}
              >
                {value}
                {suffix && (
                  <span className="font-display" style={{ fontSize: "22px", color: "#BFA06A", fontWeight: 400 }}>
                    {suffix}
                  </span>
                )}
              </p>
              <p
                className="font-ui uppercase tracking-[0.22em]"
                style={{
                  fontSize: "9px",
                  color: dark ? "rgba(255,255,255,0.45)" : "rgba(26,23,20,0.55)",
                  fontWeight: 500,
                  marginBottom: "4px",
                }}
              >
                {label}
              </p>
              <p
                className="font-body"
                style={{
                  fontSize: "11px",
                  color: dark ? "rgba(255,255,255,0.22)" : "rgba(44,40,32,0.38)",
                  fontWeight: 400,
                  fontStyle: "italic",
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
