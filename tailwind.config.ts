import type { Config } from "tailwindcss";

// Tailwind only supplies the reset (preflight); the design lives in src/index.css.
export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: { extend: {} },
  plugins: [],
} satisfies Config;
