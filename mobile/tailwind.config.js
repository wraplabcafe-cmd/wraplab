/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,jsx,ts,tsx}",
    "./components/**/*.{js,jsx,ts,tsx}",
  ],
  presets: [require("nativewind/preset")],
  theme: {
    extend: {
      colors: {
        primary: {
          50: "#e8f7ee",
          100: "#c6ecd4",
          200: "#a0e0b8",
          300: "#7ad49c",
          400: "#54c880",
          500: "#0FA958",
          600: "#0d9549",
          700: "#0b813b",
          800: "#096d2e",
          900: "#075920",
        },
        peach: {
          50: "#fff5f0",
          100: "#ffebe0",
          200: "#ffd4c2",
          300: "#ffb899",
          400: "#f5a076",
          500: "#e88b5c",
        },
        surface: {
          DEFAULT: "#F4F6F8",
          card: "#ffffff",
        },
      },
      borderRadius: {
        card: "18px",
        button: "14px",
      },
      fontFamily: {
        sans: ["System"],
      },
      spacing: {
        18: "72px",
        22: "88px",
      },
    },
  },
  plugins: [],
};
