/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        midnight: {
          DEFAULT: '#0A1128',
          light: '#131F42',
          dark: '#050917',
          deep: '#030611',
        },
        gold: {
          DEFAULT: '#C9A84C',
          light: '#E2C26E',
          dark: '#9F802F',
          soft: '#EAE1C8',
        },
        ivory: {
          DEFAULT: '#FAF9F5',
          dark: '#F0EEE8',
          warm: '#F4F2EB',
        },
      },
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', 'Inter', 'sans-serif'],
        serif: ['Outfit', 'Georgia', 'serif'],
        mono: ['"JetBrains Mono"', '"Space Mono"', 'monospace'],
      },
      animation: {
        'pulse-slow': 'pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite',
      },
    },
  },
  plugins: [],
}
