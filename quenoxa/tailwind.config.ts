import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
    "./components/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        green: "#4cff4c",
        black: "#080808",
        dark: "#0f0f0f",
        card: "#141414",
      },
      fontFamily: {
        rajdhani: ["Rajdhani", "sans-serif"],
        exo: ['"Exo 2"', "sans-serif"],
      },
    },
  },
  plugins: [],
};

export default config;
