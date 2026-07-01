/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        sage: '#8A9A8B',
        sand: '#D2B48C',
        softWhite: '#FDFBF7',
      }
    },
  },
  plugins: [],
}