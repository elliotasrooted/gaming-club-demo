/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: { extend: {
    colors: { ink: '#0A0B0F', panel: '#12141B', accent: { DEFAULT: '#7C5CFF', soft: '#A38BFF' } },
    fontFamily: { display: ['Unbounded', 'sans-serif'], sans: ['Manrope', 'system-ui', 'sans-serif'] },
    boxShadow: { glow: '0 0 30px -6px rgba(124,92,255,.6)', glowLg: '0 0 44px -4px rgba(124,92,255,.8)' },
  } },
  plugins: [],
}
