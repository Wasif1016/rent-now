import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans:  ["var(--font-geist)", "ui-sans-serif", "system-ui", "sans-serif"],
        serif: ["var(--font-instrument-serif)", "ui-serif", "serif"],
        mono:  ["var(--font-geist-mono)", "ui-monospace", "monospace"],
        geist: ["var(--font-geist)", "sans-serif"],
      },
      colors: {
        lime:  "#C8FF00",
        ink:   "#0B0C08",
        ink2:  "#111209",
        ink3:  "#17190E",
        ink4:  "#1E2012",
        ink5:  "#252818",
        // Keep old lime so existing classes don't break during migration
        "lime-legacy": "#C0F11C",
      },
      animation: {
        "fade-up":    "fadeInUp 0.4s ease forwards",
        "fade-in":    "fadeIn 0.3s ease forwards",
        "pulse-lime": "pulse-lime 2s ease-in-out infinite",
      },
      backgroundImage: {
        "lime-gradient": "linear-gradient(135deg, #C8FF00 0%, #a8e800 100%)",
        "ink-gradient":  "linear-gradient(180deg, #0B0C08 0%, #17190E 100%)",
      },
    },
  },
  plugins: [],
};

export default config;
