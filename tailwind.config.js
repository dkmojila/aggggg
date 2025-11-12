/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        'cinzel': ['Cinzel Decorative', 'serif'],
        'arnoz': ['Arnoz Pro', 'Arial', 'sans-serif'],
      },
      colors: {
        'brand': {
          'black': '#1D1D1B',
          'dark-green': '#0E3326',
          'cream-gold': '#EEE9A7',
          'accent-green': '#898954',
          'accent-green-2': '#868F69',
          'accent-green-3': '#5B6B4F',
          'grey': '#B8B986',
        },
        'gray': {
          50: '#f9fafb',
          100: '#f3f4f6',
          200: '#e5e7eb',
          300: '#B8B986',
          400: '#B8B986',
          500: '#868F69',
          600: '#5B6B4F',
          700: '#0E3326',
          800: '#0E3326',
          900: '#1D1D1B',
        },
      },
      animation: {
        'glow': 'glow 2s ease-in-out infinite',
        'float': 'float 3s ease-in-out infinite',
        'pulse-slow': 'pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite',
      },
      boxShadow: {
        'glow': '0 0 20px rgba(238, 233, 167, 0.3)',
        'glow-lg': '0 0 40px rgba(238, 233, 167, 0.4)',
        'glow-xl': '0 0 60px rgba(238, 233, 167, 0.5)',
      },
      backgroundImage: {
        'gradient-gold': 'linear-gradient(45deg, #EEE9A7, #898954)',
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
        'gradient-conic': 'conic-gradient(from 180deg at 50% 50%, var(--tw-gradient-stops))',
      },
      backdropBlur: {
        'xs': '2px',
      },
    },
  },
  plugins: [],
};

