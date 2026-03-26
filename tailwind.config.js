/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        darkBg: '#050505',
        glassBg: 'rgba(20, 20, 20, 0.4)',
        glassBorder: 'rgba(255, 255, 255, 0.08)',
        mainRed: '#b74b4b',
        mainRedHover: '#e05e5e'
      },
      fontFamily: {
        poppins: ['"Poppins"', 'sans-serif'],
      }
    },
  },
  plugins: [],
}
