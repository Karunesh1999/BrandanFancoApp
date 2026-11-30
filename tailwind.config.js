/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        cream: {
          50: '#FDFCF9',
          100: '#FAF7F2',
          200: '#F5EFE6',
          300: '#ECE3D4',
          400: '#DED1BC',
        },
        archAmber: {
          50: '#FFFBEB',
          100: '#FEF3C7',
          400: '#F59E0B',
          500: '#E58B1E',
          600: '#D97706',
          700: '#B45309',
        },
        charcoal: {
          800: '#262422',
          900: '#1C1A18',
          950: '#141312',
        }
      },
      fontFamily: {
        serif: ['"Playfair Display"', 'Georgia', 'Cambria', 'serif'],
        sans: ['"Inter"', 'system-ui', '-apple-system', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
