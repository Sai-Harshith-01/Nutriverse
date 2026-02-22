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
        eco: {
          50: '#f4f8f4', // Cinematic Cream-Green
          100: '#e8f1e8',
          200: '#d1e3d1',
          300: '#b0ccb0',
          400: '#8fad8f',
          500: '#6d8c6d', // Signature Leaf Green
          600: '#5a745a',
          700: '#475b47',
          800: '#344334',
          900: '#212a21',
          950: '#0f1f17', // Forest Dark Mode
        },
        stone: {
          50: '#fafaf9',
          100: '#f5f5f4',
          200: '#e7e5e4',
          300: '#d6d3d1',
          400: '#a8a29e',
          500: '#78716c',
          600: '#57534e',
          700: '#44403c',
          800: '#292524',
          900: '#1c1917',
          950: '#0c0a09',
        },
        soil: {
          light: '#f4f8f4', // Synced with user request
          base: '#f4f1ea',
          dark: '#0f1f17',  // Synced with user request
        },
        cream: {
          50: '#fdfdfb',
          100: '#f8f8f2',
          200: '#f1f1e6',
          300: '#e3e3cb',
        }
      },
      animation: {
        'float': 'float 6s ease-in-out infinite',
        'blob': 'blob 7s infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-15px)' },
        },
        blob: {
          '0%': { transform: 'translate(0px, 0px) scale(1)' },
          '33%': { transform: 'translate(30px, -50px) scale(1.1)' },
          '66%': { transform: 'translate(-20px, 20px) scale(0.9)' },
          '100%': { transform: 'translate(0px, 0px) scale(1)' },
        }
      },
      borderRadius: {
        '4xl': '2rem',
        '5xl': '3rem',
      }
    },
  },
  plugins: [],
}
