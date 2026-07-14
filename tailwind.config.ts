import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./data/**/*.{ts,tsx}",
    "./types/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        studio: {
          night: "#07111f",
          steel: "#0e1b2d",
          ink: "#122338",
          line: "#1f3753",
          mist: "#90b5d6",
          aqua: "#56e0ff",
          teal: "#32c6a6",
          amber: "#f5c35b",
          rose: "#ff7882"
        }
      },
      boxShadow: {
        panel: "0 24px 80px rgba(2, 12, 25, 0.45)",
        glow: "0 0 0 1px rgba(86, 224, 255, 0.16), 0 0 40px rgba(86, 224, 255, 0.14)"
      },
      backgroundImage: {
        "grid-radial":
          "radial-gradient(circle at top, rgba(86,224,255,0.18), transparent 32%), linear-gradient(180deg, rgba(8,17,30,0.94), rgba(4,10,20,1))"
      },
      fontFamily: {
        display: ["'Avenir Next'", "'Segoe UI'", "sans-serif"],
        body: ["'IBM Plex Sans'", "'Trebuchet MS'", "'Segoe UI'", "sans-serif"],
        mono: ["'IBM Plex Mono'", "'SFMono-Regular'", "'Consolas'", "monospace"]
      },
      animation: {
        "grid-shift": "grid-shift 16s linear infinite",
        pulsebeam: "pulsebeam 2.6s ease-in-out infinite"
      },
      keyframes: {
        "grid-shift": {
          "0%": { backgroundPosition: "0 0, 0 0" },
          "100%": { backgroundPosition: "120px 120px, 0 0" }
        },
        pulsebeam: {
          "0%, 100%": { opacity: "0.35", transform: "scale(1)" },
          "50%": { opacity: "1", transform: "scale(1.12)" }
        }
      }
    }
  },
  plugins: [],
};

export default config;
