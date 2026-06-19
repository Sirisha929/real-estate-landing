/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      colors: {
        brand: {
          50:  "#f0f4f8",
          100: "#d9e8ef",
          500: "#1a5c7a",
          600: "#144d67",
          700: "#0f3d52",
          900: "#071f2a",
        },
        gold: {
          400: "#d4a843",
          500: "#c49930",
        },
      },
      fontFamily: {
        display: ["'Playfair Display'", "Georgia", "serif"],
        body:    ["'Inter'", "system-ui", "sans-serif"],
      },
    },
  },
  plugins: [],
};
