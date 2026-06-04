import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          cyan: "#BEE9E8",
          cream: "#FEF9C3",
          orange: "#F3A64B",
          burgundy: "#4E2A31",
          "burgundy-dark": "#3a1f24",
        },
      },
      fontFamily: {
        sans: ["var(--font-outfit)", "system-ui", "sans-serif"],
        display: ["var(--font-outfit)", "system-ui", "sans-serif"],
      },
      boxShadow: {
        bold: "0 8px 32px rgba(78, 42, 49, 0.2)",
        card: "0 4px 24px rgba(78, 42, 49, 0.12)",
      },
    },
  },
  plugins: [],
  // Ensure brand utilities exist when referenced from CSS or dynamic classes
  safelist: [
    "bg-brand-cyan",
    "bg-brand-cream",
    "bg-brand-orange",
    "bg-brand-burgundy",
    "bg-brand-burgundy-dark",
    "text-brand-cyan",
    "text-brand-cream",
    "text-brand-orange",
    "text-brand-burgundy",
    "border-brand-cyan",
    "border-brand-orange",
    "border-brand-burgundy",
  ],
};

export default config;
