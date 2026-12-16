/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./src/**/*.{html,ts}'],
  theme: {
    extend: {
      colors: {
        primary: { DEFAULT: '#1E3A8A', dark: '#172554', light: '#DBEAFE' },
        accent: { DEFAULT: '#10B981', dark: '#059669', light: '#D1FAE5' }
      },
      fontFamily: { sans: ['"Plus Jakarta Sans"', 'system-ui', 'sans-serif'] }
    }
  },
  plugins: []
};