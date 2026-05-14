/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        background: '#0B0B0F', // deep dark background
        surface: '#15151A',    // slightly lighter for cards
        primary: '#8B5CF6',    // Violet
        secondary: '#06B6D4',  // Cyan
        accent: '#10B981',     // Emerald
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
      }
    },
  },
  plugins: [],
}
