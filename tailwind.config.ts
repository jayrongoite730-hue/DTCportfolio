import type { Config } from "tailwindcss";

function themeColor(varName: string) {
  return `rgb(var(${varName}) / <alpha-value>)`;
}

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
        canvas: themeColor("--color-canvas"),
        surface: themeColor("--color-surface"),
        "surface-2": themeColor("--color-surface-2"),
        wine: themeColor("--color-wine"),
        ink: themeColor("--color-ink"),
        muted: themeColor("--color-muted"),
        "muted-2": themeColor("--color-muted-2"),
        line: "rgb(var(--color-ink) / 0.09)",
        "line-strong": "rgb(var(--color-ink) / 0.16)",
        "on-accent": themeColor("--color-on-accent"),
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
        marquee: {
          "0%": { transform: "translateX(0)" },
          "100%": { transform: "translateX(-50%)" },
        },
      },
      animation: {
        marquee: "marquee 28s linear infinite",
      },
    },
  },
  plugins: [],
};
export default config;
