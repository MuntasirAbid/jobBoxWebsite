/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      colors: {
        primary: { DEFAULT: "#5B2156", dark: "#45173F", light: "#D7A9D1" },
        ink: "#1B1820",
        paper: "#FAF8F5",
        body: "#4A4450",
        muted: "#6B6570",
        line: "#E4DED5",
        edge: "#DDD6CC",
        soft: "#F1EAF0",
        night: "#2A1028",
      },
      fontFamily: {
        sans: ["Inter", "system-ui", "sans-serif"],
        serif: ["'Instrument Serif'", "Georgia", "serif"],
      },
    },
  },
  plugins: [require("@tailwindcss/forms")],
};
