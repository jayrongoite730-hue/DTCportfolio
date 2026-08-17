import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: ["class"],
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        canvas: "#0a0a0b",
        surface: "#121214",
        "surface-2": "#1b1b1e",
        wine: "#2b0407",
        ink: "#f5f4f0",
        muted: "#a3a1a0",
        "muted-2": "#8a8886",
        line: "rgba(245,244,240,0.09)",
        "line-strong": "rgba(245,244,240,0.16)",
        accent: {
          DEFAULT: "#e8283f",
          // Darker shade for solid-fill buttons — #e8283f only hits 3.97:1
          // against ink text (fails WCAG AA); this hits 5.16:1.
          solid: "#c81f34",
          dim: "#8c1023",
          bright: "#ff4d61",
          soft: "rgba(232,40,63,0.12)",
        },
      },
      fontFamily: {
        sans: ["var(--font-geist-sans)", "system-ui", "sans-serif"],
        mono: ["var(--font-geist-mono)", "monospace"],
        display: ["var(--font-instrument)", "serif"],
      },
      maxWidth: {
        content: "1200px",
      },
      transitionTimingFunction: {
        edit: "cubic-bezier(0.22, 1, 0.36, 1)",
      },
      keyframes: {
        "fade-up": {
          "0%": { opacity: "0", transform: "translateY(14px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
      },
    },
  },
  plugins: [],
};
export default config;
