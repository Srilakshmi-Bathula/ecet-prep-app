/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        ink: { 950: '#0A0F1E', 900: '#0F1729', 800: '#16213A', 700: '#1E2C4A' },
        circuit: { 500: '#14B8A6', 400: '#2DD4BF', 600: '#0D9488' },
        amber: { 400: '#F2B441', 500: '#E89B1F' },
        coral: { 500: '#EF6461' },
      },
      fontFamily: {
        display: ['"Sora"', 'sans-serif'],
        body: ['"Inter"', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
      boxShadow: {
        card: '0 4px 24px -4px rgba(15, 23, 42, 0.08)',
        cardDark: '0 4px 24px -4px rgba(0, 0, 0, 0.4)',
      },
      keyframes: {
        fadeUp: { '0%': { opacity: 0, transform: 'translateY(12px)' }, '100%': { opacity: 1, transform: 'translateY(0)' } },
        pulseSlow: { '0%,100%': { opacity: 1 }, '50%': { opacity: .6 } },
      },
      animation: {
        fadeUp: 'fadeUp .5s ease-out both',
        pulseSlow: 'pulseSlow 2.5s ease-in-out infinite',
      },
    },
  },
  plugins: [],
}
