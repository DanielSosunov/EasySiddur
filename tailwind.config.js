/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['"IBM Plex Sans"', 'system-ui', '-apple-system', 'sans-serif'],
        translit: ['"Atkinson Hyperlegible"', '"IBM Plex Sans"', 'sans-serif'],
        'he-frank': ['"Frank Ruhl Libre"', '"Noto Serif Hebrew"', 'serif'],
        'he-noto': ['"Noto Serif Hebrew"', '"Frank Ruhl Libre"', 'serif'],
        'he-heebo': ['Heebo', 'Arial', 'sans-serif'],
      },
      colors: {
        parchment: {
          50: '#FCFBF8',
          100: '#F6F2EA',
          200: '#EAE3D5',
          300: '#DCD1BC',
        },
        ink: {
          900: '#1D222B',
          700: '#3D4452',
          500: '#687080',
        },
        brass: {
          500: '#A67C32',
          600: '#8C6523',
        },
      },
    },
  },
  plugins: [],
};
