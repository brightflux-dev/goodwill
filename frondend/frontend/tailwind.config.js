// tailwind.config.js
/** @type {import('tailwindcss').Config} */
export default {
  // IMPORTANT: Ensure this path array points to all your React component files (.jsx, .tsx, etc.)
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        primary: "#4A90E2", // Soft Slate Blue
        "background-light": "#FFFFFF", // Crisp White
        "background-dark": "#1A1A1A", // Darker Charcoal for dark mode
        "text-light": "#333333", // Charcoal
        "text-dark": "#F3F4F6",
        "residential-accent": "#4A90E2", // Soft Slate Blue
        "home-health-accent": "#5E8D6C", // Calm Sage Green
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
