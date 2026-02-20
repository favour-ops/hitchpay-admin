/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: [
    "./index.html",
    "./src/**/*.{vue,js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
      },
      colors: {
         brand: {
          purple: '#6d28d9',
          'purple-dark': '#2E1065',
        },
        dark: {
          bg: '#0A0F1C',       // The very dark app background
          surface: '#141B2D',  // The lighter sidebar/card background
          border: '#1F2937'    // Subtle borders
        }
      }
    },
  },
  plugins: [],
}