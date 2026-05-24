import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        cream: {
          50: "#FFFDF7",
          100: "#FFF8E7",
          200: "#FFF0CC",
          300: "#FFE4A8",
          400: "#FFD074",
          500: "#FFC040",
        },
        amber: {
          warm: "#D97706",
          deep: "#92400E",
          soft: "#FDE68A",
        },
        rose: {
          warm: "#BE123C",
          blush: "#FFE4E6",
          soft: "#FB7185",
        },
        earth: {
          50: "#FAF5EB",
          100: "#F5E6CC",
          200: "#E8C98A",
          300: "#C9973A",
          400: "#A0721F",
          500: "#7C5210",
          600: "#5A3A0A",
        },
        dark: {
          900: "#1C1208",
          800: "#2D1F0E",
          700: "#3D2B15",
        },
      },
      fontFamily: {
        serif: ["Playfair Display", "Georgia", "serif"],
        sans: ["Inter", "system-ui", "sans-serif"],
      },
      backgroundImage: {
        "warm-gradient": "linear-gradient(135deg, #FFFDF7 0%, #FFF0CC 50%, #FDE68A 100%)",
        "hero-gradient": "linear-gradient(135deg, #FFF8E7 0%, #FFE4A8 100%)",
      },
      boxShadow: {
        warm: "0 8px 32px rgba(217, 119, 6, 0.12), 0 2px 8px rgba(217, 119, 6, 0.06)",
        "warm-lg": "0 20px 60px rgba(217, 119, 6, 0.18), 0 4px 16px rgba(217, 119, 6, 0.08)",
        card: "0 4px 24px rgba(0,0,0,0.06), 0 1px 4px rgba(0,0,0,0.04)",
        "card-hover": "0 12px 40px rgba(0,0,0,0.12), 0 2px 8px rgba(0,0,0,0.06)",
      },
      animation: {
        "float": "float 6s ease-in-out infinite",
        "shimmer": "shimmer 2s linear infinite",
        "fade-in-up": "fadeInUp 0.6s ease-out forwards",
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-12px)" },
        },
        shimmer: {
          "0%": { backgroundPosition: "-200% 0" },
          "100%": { backgroundPosition: "200% 0" },
        },
        fadeInUp: {
          "0%": { opacity: "0", transform: "translateY(24px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
      },
    },
  },
  plugins: [],
};

export default config;
