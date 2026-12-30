import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        carbon: "#17191C",
        paper: "#FFFFFF",
        bone: "#F4F4F2",
        mist: "#D9DADD",
        ash: "#73777D",
        orange: "#F0642B",
        "orange-dark": "#D94F1B",
        "orange-soft": "#FFF0E9",
        best: "#1B5E3A",
      },
    },
  },
  plugins: [],
};
export default config;
