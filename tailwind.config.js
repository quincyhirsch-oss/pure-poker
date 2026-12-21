/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      // Light theme (2026-12-20, to match the "style A" home hero): off-white paper,
      // near-black ink, green accent. Token NAMES are kept from the old dark theme
      // so classes didn't have to change: `teal` is now the green accent,
      // `iris`/`violet` are softer greens, `coral` is the loss red.
      colors: {
        paper: { DEFAULT: '#f6f5f1', 2: '#ffffff', 3: '#efede7' },
        // see-through border (blends into any background); /60 etc. still work
        rule: 'rgb(20 20 20 / calc(<alpha-value> * 0.11))',
        ink: { DEFAULT: '#141414', 2: '#4f4f4b', 3: '#74746e' },
        teal: '#1f7a4f',
        iris: '#2e8b5e',
        violet: '#5a7d6b',
        coral: '#c4453a',
      },
      fontFamily: {
        sans: ['"Inter Tight"', 'Geist', 'ui-sans-serif', 'system-ui', '-apple-system', 'Segoe UI', 'sans-serif'],
        display: ['"Inter Tight"', 'Geist', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        mono: ['"Geist Mono"', 'ui-monospace', '"Cascadia Mono"', 'Consolas', 'monospace'],
      },
      maxWidth: { wrap: '1160px' },
      keyframes: {
        drift: {
          '0%, 100%': { transform: 'translate3d(0,0,0) scale(1)' },
          '50%': { transform: 'translate3d(0,-24px,0) scale(1.06)' },
        },
      },
      animation: {
        drift: 'drift 18s ease-in-out infinite',
      },
    },
  },
  plugins: [],
}
