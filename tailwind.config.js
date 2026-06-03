/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{vue,js,ts}'],
  theme: {
    extend: {
      colors: {
        ikea: {
          blue: '#0058A3',
          'blue-dark': '#003F78',
          'blue-light': '#E8F1FA',
          yellow: '#FFDA1A',
          'yellow-dark': '#F0C000',
          green: '#007C5A',
          'green-light': '#E6F5F0',
          gray: '#F5F5F0',
          'gray-dark': '#929292',
          text: '#111111',
        }
      },
      fontFamily: {
        sans: ['"Noto Sans"', 'sans-serif'],
        display: ['"DM Sans"', 'sans-serif'],
      },
      borderRadius: {
        'xl': '1rem',
        '2xl': '1.5rem',
      }
    }
  },
  plugins: []
}