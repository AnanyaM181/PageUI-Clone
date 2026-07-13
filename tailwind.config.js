/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        // Page UI dark theme palette
        night: '#0B1120',        // main background (deep navy)
        'night-soft': '#111A2E', // slightly lighter section background
        'night-card': '#141D33', // card background
        primary: '#6D5DF6',      // indigo/violet (buttons, icons)
        'primary-dark': '#5747E6',
        accent: '#A855F7',       // purple accent text
        sky: '#38BDF8',          // blue gradient word "look"
        mint: '#22C55E',         // green "Steal this template" / open source
      },
      fontFamily: {
        display: ['"Quicksand"', 'sans-serif'], // rounded headings
        sans: ['"Inter"', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        glow: '0 0 30px rgba(109, 93, 246, 0.35)',
        'glow-green': '0 0 25px rgba(34, 197, 94, 0.35)',
      },
    },
  },
  plugins: [],
}
