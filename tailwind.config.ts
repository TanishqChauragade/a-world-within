import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./src/**/*.{js,ts,jsx,tsx,mdx}'],
  theme: {
    extend: {
      colors: {
        midnight: '#172536',
        gold: '#C6A36B',
        ivory: '#F1E6D0',
        forest: '#365A48',
        terracotta: '#B16B4C',
        tealKurta: '#2A6478',
        helpOrange: '#E67E22',
        sunlight: '#E8C58A'
      },
      fontFamily: {
        serif: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        sans: ['Inter', 'system-ui', 'sans-serif']
      }
    }
  },
  plugins: []
};
export default config;
