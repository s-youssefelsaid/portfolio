/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        ink: { DEFAULT: '#09070F', 2: '#100B19', 3: '#160D24' },
        violet: {
          deep: '#581C87',
          primary: '#9333EA',
          electric: '#A855F7',
          soft: '#C084FC',
        },
        fg: { DEFAULT: '#F5F3FF', muted: '#B0A8BD' },
        line: 'rgba(168, 85, 247, 0.15)',
      },
      fontFamily: {
        display: ['"Space Grotesk Variable"', 'system-ui', 'sans-serif'],
        sans: ['"Inter Variable"', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono Variable"', 'ui-monospace', 'monospace'],
      },
      transitionTimingFunction: { out: 'cubic-bezier(0.22, 1, 0.36, 1)' },
      maxWidth: { page: '88rem' },
    },
  },
  plugins: [],
};
