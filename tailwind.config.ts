import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./sections/**/*.{js,ts,jsx,tsx,mdx}",
    "./lib/**/*.{js,ts,jsx,tsx,mdx}"
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ["var(--font-geist)", "Inter", "system-ui", "sans-serif"],
        display: ["var(--font-sora)", "var(--font-geist)", "sans-serif"]
      },
      colors: {
        ink: "#0F172A",
        night: "#111827",
        cyan: {
          glow: "#22D3EE"
        },
        indigo: {
          glow: "#818CF8"
        },
        violet: {
          glow: "#A78BFA"
        }
      },
      boxShadow: {
        glow: "0 18px 44px rgba(0, 0, 0, 0.14)",
        glass: "inset 0 1px 0 rgba(255,255,255,0.78), 0 20px 80px rgba(0,0,0,0.12)"
      },
      backgroundImage: {
        "radial-grid": "radial-gradient(circle at 1px 1px, rgba(0,0,0,0.08) 1px, transparent 0)",
        "premium-gradient": "linear-gradient(135deg, rgba(0,0,0,0.95), rgba(64,64,64,0.88), rgba(214,214,214,0.95))"
      }
    }
  },
  plugins: []
};

export default config;
