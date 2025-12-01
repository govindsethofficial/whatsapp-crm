/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          DEFAULT: '#2563eb',
          dark: '#1e3a8a',
          light: '#60a5fa'
        },
        slate: {
          950: '#0f172a'
        }
      }
    }
  },
  plugins: []
};

