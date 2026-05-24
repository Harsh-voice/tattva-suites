import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        un: {
          bg: "#FAF8F4",
          deep: "#1A1714",
          gold: "#BFA06A",
          "gold-light": "#D4B88A",
          cream: "#F5EFE6",
          text: "#2C2820",
          muted: "#7A6E63",
        },
      },
      fontFamily: {
        display: ["var(--font-display)", "serif"],
        body: ["var(--font-body)", "serif"],
        ui: ["var(--font-ui)", "sans-serif"],
      },
      maxWidth: {
        container: "1200px",
      },
      letterSpacing: {
        widest2: "0.25em",
      },
    },
  },
  plugins: [],
};
export default config;
