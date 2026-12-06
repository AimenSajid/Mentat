/** @type {import('tailwindcss').Config} */
// Tokens for the Folio / Margin Notes design. DESIGN.md explains each one.
export default {
  content: ["./index.html", "./404.html", "./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      // Wide enough for the answer column plus its margin notes.
      screens: { 'margin': '860px' },
      maxWidth: { 'column': '38rem', 'page': '62rem', 'question': '85%' },
      letterSpacing: { 'wordmark': '0.2em' },
      fontSize: {
        'greeting': ['1.75rem', { lineHeight: '1.3' }],
        'body': ['1.1875rem', { lineHeight: '1.65' }],
        'note': ['0.9375rem', { lineHeight: '1.5' }],
        'hint': ['0.875rem', { lineHeight: '1.4' }],
      },
      fontFamily: {
        'heading': ['"Cormorant Garamond"', 'Georgia', 'serif'],
        'reading': ['Spectral', 'Georgia', 'serif'],
        // The wordmark only: wide and monumental, the closest free match to
        // the film's title treatment.
        'display': ['Michroma', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
      colors: {
        'canvas': '#0f1114',
        'surface': '#171a1f',
        'rule': '#2f343b',
        'ink': { DEFAULT: '#e3e7ec', muted: '#b2bac4', faint: '#96a0ab' },
        'accent': { DEFAULT: '#6cbfe6', hover: '#8dcfee', on: '#08161d' },
        'danger': '#ef9a9a',
      },
      keyframes: {
        enter: {
          '0%': { opacity: '0', transform: 'translateY(4px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        breathe: {
          '50%': { opacity: '0.55' },
        },
      },
      animation: {
        enter: 'enter 0.3s cubic-bezier(0.16, 1, 0.3, 1) both',
        breathe: 'breathe 2.4s ease-in-out infinite',
      },
    },
  },
  plugins: [],
}
