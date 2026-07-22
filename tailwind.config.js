/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{tsx,ts}'],
  theme: {
    extend: {
      fontFamily: {
        display: ['Fraunces', 'Georgia', 'serif'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      colors: {
        ink: '#151311',
        sand: '#f6f1ea',
        clay: '#b07a52',
        forest: '#26433a',
      },
    },
  },
  plugins: [],
}
