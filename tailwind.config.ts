import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "var(--background)",
        foreground: "var(--foreground)",
        primary: {
          DEFAULT: "#00FFAA",
          dark: "#00A8FF",
        },
        secondary: {
          DEFAULT: "#00A8FF",
        },
      },
    },
  },
  plugins: [],
};
export default config;
