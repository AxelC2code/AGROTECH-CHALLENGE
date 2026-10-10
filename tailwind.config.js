/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        display: ['"Bebas Neue"', '"Anton"', 'Impact', 'sans-serif'],
        sans: ['"Plus Jakarta Sans"', '"Outfit"', 'sans-serif'],
        tech: ['"Space Grotesk"', 'sans-serif'],
      },
      colors: {
        brand: {
          green: '#4CA626',
          'green-dark': '#3E9422',
          forest: '#1E4B14',
          'forest-dark': '#13330c',
          magenta: '#C11776',
          'magenta-hover': '#A31163',
          'magenta-bright': '#D81B60',
        },
      },
      boxShadow: {
        'natural': '0 10px 30px -5px rgba(0, 0, 0, 0.05)',
        'natural-lg': '0 20px 40px -10px rgba(30, 75, 20, 0.15)',
        'magenta-glow': '0 12px 28px -6px rgba(193, 23, 118, 0.35)',
        'card-glass': '0 15px 35px 0 rgba(0, 0, 0, 0.08)',
      },
      keyframes: {
        marquee: {
          '0%': { transform: 'translateX(0%)' },
          '100%': { transform: 'translateX(-50%)' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-6px)' },
        },
      },
      animation: {
        marquee: 'marquee 32s linear infinite',
        float: 'float 5s ease-in-out infinite',
      },
    },
  },
  plugins: [],
}
