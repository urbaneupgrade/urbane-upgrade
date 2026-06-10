/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './pages/**/*.{js,jsx}',
    './components/**/*.{js,jsx}',
  ],
  theme: {
    extend: {
      fontFamily: {
        display: ['Playfair Display', 'Georgia', 'serif'],
        body: ['Instrument Sans', 'system-ui', 'sans-serif'],
        mono: ['DM Mono', 'ui-monospace', 'monospace'],
      },
      colors: {
        background: 'hsl(36 20% 97%)',
        foreground: 'hsl(210 8% 10%)',
        primary: {
          DEFAULT: 'hsl(15 47% 48%)',
          foreground: 'hsl(36 20% 97%)',
        },
        secondary: {
          DEFAULT: 'hsl(36 14% 90%)',
          foreground: 'hsl(210 8% 10%)',
        },
        muted: {
          DEFAULT: 'hsl(36 14% 90%)',
          foreground: 'hsl(210 4% 46%)',
        },
        border: 'hsl(36 14% 88%)',
        card: 'hsl(36 20% 97%)',
      },
    },
  },
  plugins: [],
}
