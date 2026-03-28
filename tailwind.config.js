/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        navy: {
          DEFAULT: '#1B2C4E',
          light: '#243560',
          dark: '#141f38',
        },
        solx: {
          blue: '#1976D2',
          'blue-dark': '#1565C0',
          'blue-light': '#EEF4FB',
          red: '#E53935',
        }
      },
      boxShadow: {
        card: '0 1px 4px rgba(0,0,0,0.10)',
        'card-hover': '0 4px 12px rgba(0,0,0,0.14)',
      }
    },
  },
  plugins: [],
}
