/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        background: '#05070A',
        card: '#121620',
        primary: '#7C3AED', // Premium Violet
        secondary: '#2DD4BF', // Fresh Teal
        accent: '#F43F5E', // Energy Red
      }
    },
  },
  plugins: [],
}