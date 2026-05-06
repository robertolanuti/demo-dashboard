import type { Config } from 'tailwindcss';

export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          50: '#eef8ff',
          100: '#d8efff',
          500: '#1585d8',
          600: '#0f69b8',
          700: '#115693',
        },
      },
      boxShadow: {
        panel: '0 20px 50px -20px rgb(15 23 42 / 0.35)',
      },
    },
  },
  plugins: [],
} satisfies Config;
