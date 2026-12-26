import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        paper: "#F3ECDD",
        ink: "#181513",
        crimson: "#C8211B",
        sand: "#E8DEC8",
      },
      fontFamily: {
        mono: ["Fragment Mono", "ui-monospace", "monospace"],
        display: ["Syne", "system-ui", "sans-serif"],
        fa: ["Vazirmatn", "Lalezar", "sans-serif"],
      },
    },
  },
  plugins: [],
};

export default config;
