/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        teal: {
          900: '#061E29',
          700: '#1D546D',
          500: '#5F9598',
          100: '#F3F4F4',
        },
        primary: {
          50: '#F3F4F4',
          100: '#e1e8e9',
          200: '#c4d1d3',
          300: '#96b5b8',
          400: '#5F9598',
          500: '#4a8588',
          600: '#1D546D',
          700: '#164458',
          800: '#0f3040',
          900: '#061E29',
          950: '#021018',
        }
      }
    },
  },
  plugins: [],
}