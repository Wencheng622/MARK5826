import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          50: "#eefdf6",
          100: "#d5f9e6",
          200: "#aef1d0",
          300: "#78e4b3",
          400: "#3fce8f",
          500: "#1cb473",
          600: "#12925c",
          700: "#12744c",
          800: "#135c3f",
          900: "#124b35",
        },
        sunset: {
          50: "#fff4ed",
          100: "#ffe6d5",
          200: "#feccaa",
          300: "#fdad74",
          400: "#fb833c",
          500: "#f96316",
          600: "#ea480c",
          700: "#c2340c",
          800: "#9a2a12",
          900: "#7c2512",
        },
        grape: {
          50: "#f5f3ff",
          100: "#ede8ff",
          200: "#ddd4ff",
          300: "#c2b0ff",
          400: "#a382ff",
          500: "#8657fb",
          600: "#7638ee",
          700: "#6527d1",
          800: "#5422a9",
          900: "#461f87",
        },
        gold: {
          50: "#fffbeb",
          100: "#fff3c4",
          200: "#ffe587",
          300: "#ffd24a",
          400: "#ffbe1f",
          500: "#f9a007",
          600: "#dd7a02",
          700: "#b75606",
          800: "#94430c",
          900: "#7a380e",
        },
        ink: {
          50: "#f6f7f9",
          100: "#eceef2",
          200: "#d5d9e2",
          300: "#b0b8c8",
          400: "#8590a8",
          500: "#66728c",
          600: "#515b73",
          700: "#42495d",
          800: "#393f4e",
          900: "#252933",
        },
      },
      fontFamily: {
        display: ["var(--font-baloo)", "system-ui", "sans-serif"],
        sans: ["var(--font-nunito)", "system-ui", "sans-serif"],
      },
      boxShadow: {
        soft: "0 10px 30px -10px rgba(18, 116, 76, 0.18)",
        card: "0 4px 20px -4px rgba(37, 41, 51, 0.08)",
        pop: "0 2px 0 0 rgba(0,0,0,0.12)",
      },
      borderRadius: {
        "4xl": "2rem",
        "5xl": "2.5rem",
      },
      keyframes: {
        "pop-in": {
          "0%": { transform: "scale(0.9)", opacity: "0" },
          "100%": { transform: "scale(1)", opacity: "1" },
        },
        wiggle: {
          "0%, 100%": { transform: "rotate(-3deg)" },
          "50%": { transform: "rotate(3deg)" },
        },
        "float-y": {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-6px)" },
        },
      },
      animation: {
        "pop-in": "pop-in 0.25s ease-out",
        wiggle: "wiggle 0.6s ease-in-out",
        "float-y": "float-y 3s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};
export default config;
