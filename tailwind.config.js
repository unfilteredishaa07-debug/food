/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      fontFamily: {
        sans: ['Poppins', 'sans-serif'],
      },
      colors: {
        saffron: {
          50: '#fff9f2',
          100: '#ffeed6',
          200: '#fed7aa',
          300: '#fdb774',
          400: '#fb923c',
          500: '#ea580c', // rich warm saffron/orange
          600: '#c2410c',
          700: '#9a3412',
          800: '#7c2d12',
          900: '#431407',
        },
        forest: {
          50: '#f0fdf4',
          100: '#dcfce7',
          200: '#bbf7d0',
          300: '#86efac',
          400: '#4ade80',
          500: '#22c55e',
          600: '#16a34a',
          700: '#15803d',
          800: '#166534',
          900: '#14532d', // deep rich green
          950: '#052e16',
        },
        cream: {
          50: '#fefdfa',
          100: '#fdfbf7',
          200: '#f9f5ec',
          300: '#f2ebdb',
          400: '#e5dcbe',
          500: '#d5c79e',
        }
      },
      boxShadow: {
        'warm': '0 10px 25px -5px rgba(234, 88, 12, 0.08), 0 8px 10px -6px rgba(234, 88, 12, 0.04)',
        'warm-lg': '0 20px 30px -10px rgba(234, 88, 12, 0.12), 0 10px 15px -5px rgba(20, 83, 45, 0.06)',
      }
    },
  },
  plugins: [],
}
