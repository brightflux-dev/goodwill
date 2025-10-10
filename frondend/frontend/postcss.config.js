// postcss.config.js

export default {
  plugins: {
    // 💡 CHANGE 1: Use the new dedicated package for the PostCSS plugin
    "@tailwindcss/postcss": {},

    // Auto-pre-fixes CSS for broader browser compatibility
    autoprefixer: {},
  },
};
