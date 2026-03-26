/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          50: '#f1f8fc',
          100: '#e1f0f8',
          200: '#bce1f1',
          300: '#81cae6',
          400: '#3fabd7',
          500: '#2FA4D7',
          600: '#1d83b5',
          700: '#196a93',
          800: '#18597a',
          900: '#194b66',
          950: '#113044',
        },
        accent: '#E76F2E',
        bone: '#F5E9D8',
        bistre: '#3E2C23',
      }
    },
  },
  plugins: [],
}
