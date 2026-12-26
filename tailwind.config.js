/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['"DM Sans"', 'system-ui', 'sans-serif'],
        serif: ['"Instrument Serif"', 'Georgia', 'serif'],
        hand: ['"Caveat"', 'cursive'],
        mono: ['"DM Mono"', 'ui-monospace', 'monospace'],
      },
      colors: {
        desk: {
          bg: '#0e1418',
          surface: '#152026',
          elevated: '#1c2a32',
        },
        paper: {
          cream: '#f3ece2',
          warm: '#ebe1d3',
          ink: '#222b2e',
          muted: '#586569',
        },
        brass: {
          DEFAULT: '#d4a259',
          soft: '#e5c185',
        },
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
