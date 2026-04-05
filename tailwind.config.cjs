/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        bg: {
          DEFAULT: "#0a0d17",
          elevated: "#111627",
          subtle: "#1a1f35",
        },
        accent: {
          DEFAULT: "#8b5cf6",
          muted: "#7c3aed",
          subtle: "rgba(139,92,246,0.08)",
          warm: "#f59e0b",
        },
        surface: {
          DEFAULT: "#161b2e",
          border: "rgba(255,255,255,0.06)",
        },
      },
      fontFamily: {
        sans: ["Inter", "system-ui", "sans-serif"],
      },
      animation: {
        "reveal-line": "reveal-line 0.8s cubic-bezier(0.65, 0, 0.35, 1) forwards",
        "fade-up": "fade-up 0.7s cubic-bezier(0.25, 0.1, 0.25, 1) forwards",
      },
      keyframes: {
        "reveal-line": {
          "0%": { width: "0px" },
          "100%": { width: "64px" },
        },
        "fade-up": {
          "0%": { opacity: "0", transform: "translateY(20px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
      },
    },
  },
  plugins: [],
};
