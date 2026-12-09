/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        zm: {
          black: '#0A0A0A',
          card: '#141414',
          surface: '#1C1C1F',
          border: '#27272A',
          red: '#E50914',
          redHover: '#FF3030',
          gray: '#A1A1AA'
        }
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      }
    },
  },
  plugins: [],
}
