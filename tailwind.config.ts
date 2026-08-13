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
        navy: {
          50:  "#e8eaf6",
          100: "#c5cae9",
          200: "#9fa8da",
          300: "#7986cb",
          400: "#5c6bc0",
          500: "#3f51b5",
          600: "#1a237e",
          700: "#0d1b4b",
          800: "#091235",
          900: "#050c24",
          950: "#020810",
        },
        gold: {
          50:  "#fffbeb",
          100: "#fef3c7",
          200: "#fde68a",
          300: "#fcd34d",
          400: "#fbbf24",
          500: "#c8962c",
          600: "#b07d20",
          700: "#92651a",
          800: "#744e14",
          900: "#5a3c10",
        },
        saffron: {
          400: "#fb923c",
          500: "#f97316",
          600: "#ea580c",
        },
        ivory: {
          100: "#fdf9f0",
          200: "#faf3e0",
          300: "#f5e6c8",
        },
      },

      fontFamily: {
        serif: ["'Playfair Display'", "Georgia", "serif"],
        sans:  ["Inter", "system-ui", "sans-serif"],
        devanagari: ["'Noto Sans Devanagari'", "serif"],
      },

      backgroundImage: {
        "gold-gradient":
          "linear-gradient(135deg, #c8962c 0%, #fbbf24 50%, #c8962c 100%)",
        "navy-gradient":
          "linear-gradient(180deg, #050c24 0%, #0d1b4b 100%)",
      },

      boxShadow: {
        gold:    "0 0 30px rgba(200,150,44,0.3)",
        "gold-lg": "0 0 60px rgba(200,150,44,0.4)",
        navy:    "0 25px 50px rgba(5,12,36,0.5)",
        card:    "0 4px 24px rgba(5,12,36,0.15)",
      },

      borderRadius: {
        "4xl": "2rem",
      },

      spacing: {
        "18": "4.5rem",
        "88": "22rem",
      },

      animation: {
        "fade-up":     "fadeUp 0.8s ease-out both",
        "fade-in":     "fadeIn 0.8s ease-in-out both",
        "gold-shimmer":"goldShimmer 4s ease-in-out infinite",
        "slow-spin":   "slowSpin 60s linear infinite",
        "pulse-slow":  "pulse 4s cubic-bezier(0.4,0,0.6,1) infinite",
        float:         "float 6s ease-in-out infinite",
      },

      keyframes: {
        fadeUp: {
          "0%":   { opacity: "0", transform: "translateY(30px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        fadeIn: {
          "0%":   { opacity: "0" },
          "100%": { opacity: "1" },
        },
        goldShimmer: {
          "0%,100%": { backgroundPosition: "0% 50%" },
          "50%":     { backgroundPosition: "100% 50%" },
        },
        slowSpin: {
          from: { transform: "rotate(0deg)" },
          to:   { transform: "rotate(360deg)" },
        },
        float: {
          "0%,100%": { transform: "translateY(0px)" },
          "50%":     { transform: "translateY(-20px)" },
        },
      },

      typography: {},
    },
  },
  plugins: [],
};

export default config;
