/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        darkBg: "#050515",
        spaceDeep: "#09092b",
        surface: "#111827",
        cyanAccent: "#00f2fe",
        indigoAccent: "#8b5cf6",
        cyberTeal: "#06B6D4",
        neonPurple: "#8B5CF6",
        neonGreen: "#10b981",
        neonMagenta: "#ec4899",
        neonOrange: "#f59e0b",
        glassWhite: "rgba(255, 255, 255, 0.05)",
        textPrimary: "#F8FAFC",
        textSecondary: "#CBD5E1",
        borderSubtle: "rgba(255, 255, 255, 0.08)",
      },
      fontFamily: {
        sans: ["Outfit", "Inter", "sans-serif"],
        mono: ["Fira Code", "Courier New", "monospace"],
      },
      animation: {
        "float": "float 6s ease-in-out infinite",
        "pulse-slow": "pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite",
        "aurora-slow": "aurora 20s linear infinite",
        "aurora-reverse": "aurora-rev 25s linear infinite",
        "spin-slow": "spin 15s linear infinite",
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-12px)" },
        },
        aurora: {
          "0%": { transform: "translate(0px, 0px) rotate(0deg)" },
          "50%": { transform: "translate(30px, 40px) rotate(180deg)" },
          "100%": { transform: "translate(0px, 0px) rotate(360deg)" },
        },
        "aurora-rev": {
          "0%": { transform: "translate(0px, 0px) rotate(360deg)" },
          "50%": { transform: "translate(-40px, -20px) rotate(180deg)" },
          "100%": { transform: "translate(0px, 0px) rotate(0deg)" },
        }
      },
      backdropBlur: {
        xs: "2px",
      }
    },
  },
  plugins: [],
}
