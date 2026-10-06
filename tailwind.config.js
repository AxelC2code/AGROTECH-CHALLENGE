/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        background: '#0B0F19',
        card: '#1A233A',
        primary: '#A855F7', // Purple
        secondary: '#10B981', // Neon green
        accent: '#22D3EE', // Cyan
        textMain: '#F8FAFC',
        textMuted: '#94A3B8',
      }
    },
  },
  plugins: [],
}
