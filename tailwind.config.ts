import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./src/**/*.{js,ts,jsx,tsx,mdx}'],
  theme: {
    extend: {
      colors: {
        accent: '#0056b3',
        'accent-dark': '#003d82',
        'card-border': '#e0e0e0',
      },
      fontFamily: {
        sans: ['Inter', 'Noto Sans KR', 'sans-serif'],
      },
      boxShadow: {
        light: '0 4px 20px rgba(0,0,0,0.05)',
        hover: '0 10px 30px rgba(0,0,0,0.1)',
      },
    },
  },
  plugins: [],
};

export default config;
