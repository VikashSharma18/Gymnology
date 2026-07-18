import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        obsidian: "#05070C",
        panel: "#0B0F17",
        "panel-2": "#0F1420",
        edge: "rgba(255,255,255,0.08)",
        ice: {
          DEFAULT: "#5EC8FF",
          soft: "#9FE0FF",
          dim: "rgba(94,200,255,0.15)",
        },
        violet: {
          DEFAULT: "#8B7CF6",
          dim: "rgba(139,124,246,0.18)",
        },
        ink: "#F4F6FA",
        muted: "#8B95A8",
      },
      fontFamily: {
        display: ["var(--font-display)", "sans-serif"],
        body: ["var(--font-body)", "sans-serif"],
      },
      backgroundImage: {
        "grid-glow":
          "radial-gradient(circle at 50% 0%, rgba(94,200,255,0.12), transparent 60%)",
        "node-mesh":
          "linear-gradient(180deg, rgba(94,200,255,0.06) 0%, transparent 100%)",
      },
      boxShadow: {
        glow: "0 0 40px rgba(94,200,255,0.25)",
        "glow-lg": "0 0 80px rgba(94,200,255,0.2)",
        "violet-glow": "0 0 40px rgba(139,124,246,0.25)",
      },
      animation: {
        "pulse-slow": "pulse 4s cubic-bezier(0.4,0,0.6,1) infinite",
        float: "float 6s ease-in-out infinite",
        "spin-slow": "spin 20s linear infinite",
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-14px)" },
        },
      },
    },
  },
  plugins: [],
};
export default config;
