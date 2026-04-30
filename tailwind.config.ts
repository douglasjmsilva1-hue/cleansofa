import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ["var(--font-dm-sans)", "system-ui", "sans-serif"],
        serif: ["var(--font-cormorant)", "Georgia", "serif"],
      },
      colors: {
        primary: {
          DEFAULT: "#1f3d2b",
          light: "#2d5a3e",
          dark: "#1a3328",
        },
        gold: {
          DEFAULT: "#b8904a",
          light: "#e8c07a",
        },
        cream: "#faf8f4",
        border: "#e8e2d6",
      },
    },
  },
  plugins: [],
};

export default config;
