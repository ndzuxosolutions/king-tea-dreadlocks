import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#C19A6B',
          light: '#D4AF7A',
          dark: '#A67C52',
        },
        secondary: {
          DEFAULT: '#8B4513',
          light: '#A0522D',
          dark: '#6B3410',
        },
        accent: {
          DEFAULT: '#CD7F32',
          light: '#DAA520',
        },
        dark: {
          DEFAULT: '#1A1A1A',
          light: '#2D2D2D',
        },
      },
      fontFamily: {
        heading: ['Cinzel', 'serif'],
        body: ['Montserrat', 'sans-serif'],
      },
      backgroundImage: {
        'gradient-primary': 'linear-gradient(135deg, #C19A6B 0%, #8B4513 100%)',
        'gradient-overlay': 'linear-gradient(135deg, rgba(193,154,107,0.9) 0%, rgba(139,69,19,0.9) 100%)',
      },
    },
  },
  plugins: [],
};
export default config;
