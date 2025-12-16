import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        "void-black": "#0E0E0E",
        "deep-surface": "#121212",
        "prism-yellow": "#F3E68F",
        "neon-pink": "#EFA9B6",
        "cyber-cyan": "#4AF2EA",
        "zinc-400": "#A1A1AA",
      },
      fontFamily: {
        sans: ["var(--font-inter)", "Inter", "system-ui", "sans-serif"],
      },
      boxShadow: {
        "glow-yellow": "0 0 30px 0 rgba(243, 230, 143, 0.35)",
        "glow-cyan": "0 0 40px 0 rgba(74, 242, 234, 0.28)",
      },
      backgroundImage: {
        "grid-noise":
          "linear-gradient(0deg, rgba(255,255,255,0.02) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.02) 1px, transparent 1px)",
      },
      backgroundSize: {
        "grid-noise": "60px 60px",
      },
    },
  },
  plugins: [],
};

export default config;
