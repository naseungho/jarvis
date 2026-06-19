/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx}",
  ],
  theme: {
    extend: {
      colors: {
        'dark-bg': '#0a0e27',
        'dark-card': '#1a1f3a',
        'dark-border': '#2a3f5f',
        'cyan': '#00d9ff',
        'cyan-dark': '#0099cc',
        'orange': '#ff8c00',
      },
      boxShadow: {
        'glow': '0 0 20px rgba(0, 217, 255, 0.3)',
        'glow-orange': '0 0 20px rgba(255, 140, 0, 0.3)',
      },
    },
  },
  plugins: [],
}
