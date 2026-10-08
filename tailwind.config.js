/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      fontFamily: {
        sans: ['"Space Grotesk"', '"Plus Jakarta Sans"', 'Inter', 'sans-serif'],
        tech: ['"Chakra Petch"', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
      colors: {
        cyber: {
          black: '#000000',
          dark: '#050508',
          card: 'rgba(10, 10, 15, 0.65)',
          green: '#22c55e',
          'neon-green': '#00ff66',
          purple: '#a855f7',
          magenta: '#d946ef',
        },
      },
      boxShadow: {
        'neon-green': '0 0 20px rgba(34, 197, 94, 0.4)',
        'neon-purple': '0 0 20px rgba(168, 85, 247, 0.45)',
        'cyber-glow': '0 0 25px rgba(168, 85, 247, 0.35), 0 0 10px rgba(34, 197, 94, 0.2)',
      },
      keyframes: {
        marquee: {
          '0%': { transform: 'translateX(0%)' },
          '100%': { transform: 'translateX(-50%)' },
        },
      },
      animation: {
        marquee: 'marquee 30s linear infinite',
      },
    },
  },
  plugins: [],
}
