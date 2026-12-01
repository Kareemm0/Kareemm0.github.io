import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/data/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontSize: {
        xs: ["calc(0.75rem + 0.5px)", { lineHeight: "1rem" }],
        sm: ["calc(0.875rem + 0.5px)", { lineHeight: "1.25rem" }],
        base: ["calc(1rem + 0.5px)", { lineHeight: "1.5rem" }],
        lg: ["calc(1.125rem + 0.5px)", { lineHeight: "1.75rem" }],
        xl: ["calc(1.25rem + 0.5px)", { lineHeight: "1.75rem" }],
        "2xl": ["calc(1.5rem + 0.5px)", { lineHeight: "2rem" }],
        "3xl": ["calc(1.875rem + 0.5px)", { lineHeight: "2.25rem" }],
        "4xl": ["calc(2.25rem + 0.5px)", { lineHeight: "2.5rem" }],
        "5xl": ["calc(3rem + 0.5px)", { lineHeight: "1" }],
        "6xl": ["calc(3.75rem + 0.5px)", { lineHeight: "1" }],
        "7xl": ["calc(4.5rem + 0.5px)", { lineHeight: "1" }],
        "8xl": ["calc(6rem + 0.5px)", { lineHeight: "1" }],
        "9xl": ["calc(8rem + 0.5px)", { lineHeight: "1" }],
      },
      fontFamily: {
        sans: ["var(--font-sans)", "Inter", "system-ui", "-apple-system", "sans-serif"],
        mono: ["var(--font-mono)", "JetBrains Mono", "ui-monospace", "SFMono-Regular", "monospace"],
      },
      colors: {
        brand: {
          50: "#eff6ff",
          100: "#dbeafe",
          200: "#bfdbfe",
          300: "#93c5fd",
          400: "#60a5fa",
          500: "#3b82f6",
          600: "#2563eb",
          700: "#1d4ed8",
          800: "#1e40af",
          900: "#1e3a8a",
        },
      },
      boxShadow: {
        glow: "0 0 40px -10px rgba(59, 130, 246, 0.25)",
        "card-dark": "0 1px 0 0 rgba(255,255,255,0.06) inset, 0 20px 40px -20px rgba(0,0,0,0.7)",
        "card-light": "0 1px 2px 0 rgba(15,23,42,0.04), 0 12px 32px -12px rgba(15,23,42,0.08)",
      },
      keyframes: {
        shimmer: {
          "0%": { backgroundPosition: "-200% 0" },
          "100%": { backgroundPosition: "200% 0" },
        },
      },
      animation: {
        shimmer: "shimmer 8s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};

export default config;
