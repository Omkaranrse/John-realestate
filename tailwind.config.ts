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
        ivory: "#F7F6F2",
        stone: "#EFEEE9",
        charcoal: "#20211F",
        "dark-surface": "#20221F",
        muted: "#77766F",
        bronze: "#A88B63",
        "bronze-dark": "#8F734E",
        hairline: "#E2DFD7",
      },
      fontFamily: {
        serif: ["var(--font-serif)", "Georgia", "serif"],
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
      },
      maxWidth: {
        editorial: "1360px",
      },
    },
  },
  plugins: [],
};

export default config;
