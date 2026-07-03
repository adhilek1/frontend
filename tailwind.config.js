/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        navy: "#050816",
        panel: "#0b1230",
        electric: "#3366ff",
        violet: "#7c3dff",
        trophy: "#f5c451"
      },
      boxShadow: {
        gold: "0 0 55px rgba(245,196,81,.42)",
        blue: "0 0 42px rgba(51,102,255,.28)"
      }
    }
  },
  plugins: []
};
