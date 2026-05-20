/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        emeraldDeep: "#062e28",
        emeraldInk: "#0a3d34",
        moss: "#315b45",
        gold: "#d8ad45",
        goldSoft: "#f4df9b",
        ivory: "#fffaf0"
      },
      fontFamily: {
        display: ["Playfair Display", "Georgia", "serif"],
        sans: ["Inter", "ui-sans-serif", "system-ui", "sans-serif"]
      },
      boxShadow: {
        gold: "0 24px 70px rgba(216, 173, 69, 0.22)"
      }
    }
  },
  plugins: []
};
