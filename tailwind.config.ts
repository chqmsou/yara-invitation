import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        midnight: "#120a1f",
        plum: {
          DEFAULT: "#2a1140",
          light: "#3b1a56",
        },
        rose: {
          DEFAULT: "#ff4d8d",
          soft: "#ff8fb3",
          deep: "#e8226f",
        },
        orchid: {
          DEFAULT: "#a855f7",
          soft: "#c88bff",
        },
        gold: "#f2c879",
        cream: "#fdf2fb",
      },
      fontFamily: {
        display: ["var(--font-display)", "serif"],
        body: ["var(--font-body)", "sans-serif"],
      },
      backgroundImage: {
        "yara-gradient":
          "radial-gradient(120% 120% at 50% 0%, #2a1140 0%, #1a0d2e 45%, #120a1f 100%)",
        "yara-glow":
          "radial-gradient(circle at 50% 50%, rgba(255,77,141,0.35) 0%, rgba(168,85,247,0.18) 45%, transparent 70%)",
      },
      boxShadow: {
        glow: "0 0 60px -10px rgba(255,77,141,0.45)",
        "glow-lg": "0 0 120px -20px rgba(168,85,247,0.55)",
      },
      keyframes: {
        float: {
          "0%": { transform: "translateY(0) translateX(0) rotate(0deg)", opacity: "0" },
          "10%": { opacity: "1" },
          "90%": { opacity: "1" },
          "100%": { transform: "translateY(-110vh) translateX(var(--drift, 20px)) rotate(20deg)", opacity: "0" },
        },
        pulseGlow: {
          "0%, 100%": { opacity: "0.6", transform: "scale(1)" },
          "50%": { opacity: "1", transform: "scale(1.08)" },
        },
        shimmer: {
          "0%": { backgroundPosition: "-200% 0" },
          "100%": { backgroundPosition: "200% 0" },
        },
      },
      animation: {
        float: "float linear infinite",
        pulseGlow: "pulseGlow 3.5s ease-in-out infinite",
        shimmer: "shimmer 3s linear infinite",
      },
    },
  },
  plugins: [],
};
export default config;
