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
          pink: '#0077FF',
          orange: '#2563eb',
          amber: '#0891b2'
        }
      }
    }
  },
  plugins: [],
}
