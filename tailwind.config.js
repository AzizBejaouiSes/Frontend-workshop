/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        primary: "#4361ee",
        secondary: "#3a0ca3",
        success: "#4cc9f0",
        warning: "#f72585",
      },
    },
  },
  plugins: [],
};
