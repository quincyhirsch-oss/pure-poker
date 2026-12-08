/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      // Design system modeled on paintbrushdb.com — charcoal paper, soft ink,
      // teal → iris → violet accent ramp, coral for losses.
      colors: {
        paper: { DEFAULT: '#131415', 2: '#18191b', 3: '#1e1f22' },
        rule: '#2a2c31',
        ink: { DEFAULT: '#f3f4f6', 2: '#b9bec6', 3: '#848a93' },
        teal: '#5fd0bb',
        iris: '#6d8fe0',
        violet: '#9b84d6',
        coral: '#f08a6c',
      },
      fontFamily: {
        sans: ['Geist', 'ui-sans-serif', 'system-ui', '-apple-system', 'Segoe UI', 'sans-serif'],
        display: ['Geist', 'ui-sans-serif', 'system-ui', 'sans-serif'],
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
