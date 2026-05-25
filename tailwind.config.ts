import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./lib/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        // Deep ocean teal — primary (trust, medical)
        teal: {
          50: "#EEF6F7",
          100: "#D6E8EC",
          200: "#A9CDD4",
          300: "#7AB1BB",
          400: "#4D8E9A",
          500: "#2D6E7C",
          600: "#1B5A68",
          700: "#0F4C5C", // primary
          800: "#0B3B47",
          900: "#082A33",
        },
        // Warm sand/cream
        sand: {
          50: "#FBF8F1",
          100: "#FAF5EC", // base bg
          200: "#F2EAD8",
          300: "#E8DCC0",
          400: "#D9C8A1",
          500: "#C4AE82",
        },
        // Soft coral/peach accent — CTAs and warmth
        coral: {
          50: "#FDF3EC",
          100: "#FBE3D2",
          200: "#F5C5A4",
          300: "#EFA877",
          400: "#E8A87C", // accent
          500: "#DC8B57",
          600: "#C0703E",
          700: "#945730",
        },
        // Soft charcoal for text
        ink: {
          900: "#1F2937", // body text
          800: "#374151",
          700: "#4B5563",
          600: "#6B7280",
          500: "#9CA3AF",
          400: "#D1D5DB",
        },
      },
      fontFamily: {
        // Display — warm serif
        display: ['var(--font-fraunces)', "ui-serif", "Georgia", "serif"],
        // Body — clean accessible sans
        body: ['var(--font-source-sans)', "ui-sans-serif", "system-ui", "sans-serif"],
      },
      fontSize: {
        // Patient-friendly larger base
        base: ["1.0625rem", { lineHeight: "1.65" }], // 17px
        lg: ["1.1875rem", { lineHeight: "1.6" }], // 19px
        xl: ["1.3125rem", { lineHeight: "1.55" }], // 21px
      },
      letterSpacing: {
        eyebrow: "0.16em",
      },
      boxShadow: {
        soft: "0 1px 2px rgba(15, 76, 92, 0.04), 0 8px 24px rgba(15, 76, 92, 0.06)",
        lift: "0 4px 12px rgba(15, 76, 92, 0.08), 0 20px 40px rgba(15, 76, 92, 0.10)",
        glow: "0 0 0 4px rgba(232, 168, 124, 0.18)",
      },
      borderRadius: {
        xl: "0.875rem",
        "2xl": "1.25rem",
        "3xl": "2rem",
      },
      keyframes: {
        "marquee": {
          "0%": { transform: "translateX(0%)" },
          "100%": { transform: "translateX(-50%)" },
        },
        "fade-up": {
          "0%": { opacity: "0", transform: "translateY(12px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        "fade-in": {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
        "drift": {
          "0%, 100%": { transform: "translate(0, 0) scale(1)" },
          "33%": { transform: "translate(3%, -4%) scale(1.06)" },
          "66%": { transform: "translate(-3%, 3%) scale(0.97)" },
        },
        "drift-slow": {
          "0%, 100%": { transform: "translate(0, 0) scale(1)" },
          "50%": { transform: "translate(-4%, 4%) scale(1.08)" },
        },
        "shimmer": {
          "0%": { backgroundPosition: "-200% 0" },
          "100%": { backgroundPosition: "200% 0" },
        },
      },
      animation: {
        marquee: "marquee 32s linear infinite",
        "fade-up": "fade-up 0.6s ease-out forwards",
        "fade-in": "fade-in 0.6s ease-out forwards",
        drift: "drift 18s ease-in-out infinite",
        "drift-slow": "drift-slow 24s ease-in-out infinite",
        shimmer: "shimmer 2.5s linear infinite",
      },
      transitionTimingFunction: {
        gentle: "cubic-bezier(0.22, 0.61, 0.36, 1)",
      },
    },
  },
  plugins: [],
};

export default config;
