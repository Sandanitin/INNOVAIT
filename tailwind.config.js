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
          50: '#e6f1ff',
          100: '#cce2ff',
          200: '#99c5ff',
          300: '#66a8ff',
          400: '#338bff',
          500: '#0066FF', // Main blue
          600: '#0052cc',
          700: '#003d99',
          800: '#002966',
          900: '#001433',
        },
        secondary: {
          50: '#f8fafc',
          100: '#f1f5f9',
          200: '#e2e8f0',
          300: '#cbd5e1',
          400: '#94a3b8',
          500: '#64748b', // Main gray
          600: '#475569',
          700: '#334155',
          800: '#1e293b',
          900: '#0f172a', // Dark blackish
        },
        dark: {
          50: '#f8fafc',
          100: '#f1f5f9',
          200: '#e2e8f0',
          300: '#cbd5e1',
          400: '#94a3b8',
          500: '#64748b',
          600: '#475569',
          700: '#334155',
          800: '#1e293b',
          900: '#020617', // Deep black
        }
      },
    },
  },
  plugins: [
    // Removed @tailwindcss/forms plugin
  ],
}