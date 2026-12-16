import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        hes: {
          plum: "#3D1E38",
          plumDeep: "#2A1226",
          orange: "#C85A17",
          orangeHover: "#AD4B10",
          gold: "#D49A3A",
          ivory: "#FAF7F2",
          ivoryAlt: "#F2ECE3",
          charcoal: "#1F2024",
          muted: "#5A565D",
          border: "#E5DDD1",
        },
      },
      fontFamily: {
        serif: ["var(--font-cormorant)", "Georgia", "serif"],
        sans: ["var(--font-jakarta)", "system-ui", "sans-serif"],
      },
    },
  },
  plugins: [],
};
export default config;
