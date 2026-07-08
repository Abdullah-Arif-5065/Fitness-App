import type { Config } from "tailwindcss";
import tailwindcssAnimate from "tailwindcss-animate";

/**
 * Design tokens for "Pulse" — the visual identity for this fitness tracker.
 *
 * Two accents map to the two physiological states the app cares about:
 *   - ember (coral/red)  → exertion, effort, heart rate under load
 *   - tide  (teal)       → recovery, calm, hydration, steady state
 *
 * Background stays a deep cool ink rather than pure black so surfaces can
 * separate with tone instead of heavy shadows.
 */
export default {
  darkMode: "class",
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: {
          DEFAULT: "#0E1116",
          50: "#F5F6F7",
          100: "#E7E9EC",
          200: "#C7CCD3",
          300: "#9BA3AF",
          400: "#6B7684",
          500: "#4A535F",
          600: "#333A43",
          700: "#232830",
          800: "#171B21",
          900: "#0E1116",
          950: "#090B0E",
        },
        ember: {
          DEFAULT: "#FF6452",
          50: "#FFF1EE",
          100: "#FFDFD8",
          200: "#FFB8AA",
          300: "#FF9280",
          400: "#FF7A63",
          500: "#FF6452",
          600: "#E8452F",
          700: "#C13323",
          800: "#8F2519",
          900: "#5E180F",
        },
        tide: {
          DEFAULT: "#34D8B0",
          50: "#EAFBF7",
          100: "#CBF5E9",
          200: "#98EBD4",
          300: "#63DFBE",
          400: "#34D8B0",
          500: "#1FB897",
          600: "#17927A",
          700: "#126E5C",
          800: "#0C4A3D",
          900: "#07281F",
        },
        paper: "#F7F5F1",
      },
      fontFamily: {
        display: ["\"Space Grotesk\"", "sans-serif"],
        body: ["\"Inter\"", "sans-serif"],
        mono: ["\"JetBrains Mono\"", "monospace"],
      },
      borderRadius: {
        card: "1rem",
        pill: "999px",
      },
      keyframes: {
        "pulse-line": {
          "0%, 100%": { transform: "scaleY(1)" },
          "50%": { transform: "scaleY(1.6)" },
        },
        "fade-up": {
          from: { opacity: "0", transform: "translateY(8px)" },
          to: { opacity: "1", transform: "translateY(0)" },
        },
      },
      animation: {
        "pulse-line": "pulse-line 1.6s ease-in-out infinite",
        "fade-up": "fade-up 0.4s ease-out both",
      },
    },
  },
  plugins: [tailwindcssAnimate],
} satisfies Config;
