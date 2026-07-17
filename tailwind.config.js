/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./*.html"],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Outfit', 'sans-serif'],
      },
      colors: {
        brand: {
          pink: '#FF0055',
          orange: '#f97316',
          amber: '#b45309'
        }
      }
    }
  },
  plugins: [],
}
