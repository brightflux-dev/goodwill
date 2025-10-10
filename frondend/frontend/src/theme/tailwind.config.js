// tailwind.config.js
/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        primary: "#4A90E2",
        "background-light": "#FFFFFF",
        "background-dark": "#1A1A1A",
        "text-light": "#333333",
        "text-dark": "#F3F4F6",
        "residential-accent": "#4A90E2",
        "home-health-accent": "#5E8D6C",
      },
      fontFamily: {
        display: ["Inter", "sans-serif"],
      },
      borderRadius: {
        DEFAULT: "0.25rem",
        lg: "0.5rem",
        xl: "0.75rem",
        full: "9999px",
      },
    },
  },
  plugins: [],
};
