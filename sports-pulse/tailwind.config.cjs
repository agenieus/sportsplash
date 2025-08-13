/* eslint-env node */
/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      colors: {
        primary: "#22c55e", // your green
        secondary: "#eab308", // yellow accent
      },
      keyframes: {
        menuDrop: {
          "0%": {
            opacity: "0",
            transform: "translateY(-100%) rotateX(30deg) scale(0.95)",
          },
          "60%": {
            opacity: "1",
            transform: "translateY(10px) rotateX(0deg) scale(1.02)",
          },
          "80%": {
            transform: "translateY(-5px) scale(0.98)",
          },
          "100%": {
            transform: "translateY(0) scale(1)",
          },
        },
        fadeIn: {
          '0%': { opacity: '0', transform: 'translateY(20px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
      },
      animation: {
        menuDrop: "menuDrop 0.6s ease-out forwards",
        fadeIn: 'fadeIn 0.5s ease-out forwards',
      },
    },
  },
  plugins: [],
};