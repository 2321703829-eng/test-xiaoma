import type { Config } from 'tailwindcss';

export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        ink: '#17212b',
        paper: '#f7f7f2',
        line: '#dad7ca',
        moss: '#546a46',
        flame: '#c35a28',
        marine: '#2f5d7c',
        berry: '#8c3d68',
      },
      boxShadow: {
        soft: '0 18px 60px rgba(23, 33, 43, 0.12)',
      },
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
} satisfies Config;
