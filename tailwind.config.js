/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        bg: '#0a0a0a',
        surface: '#111111',
        'surface-raised': '#1a1a1a',
        gold: '#c9a84c',
        'gold-hover': '#d4b85c',
        'gold-subtle': 'rgba(201, 168, 76, 0.12)',
        cream: '#f5f0e8',
        muted: '#a09882',
        border: 'rgba(201, 168, 76, 0.15)',
        'border-subtle': 'rgba(255, 255, 255, 0.06)',
      },
      fontFamily: {
        heading: ['Playfair Display', 'Georgia', 'serif'],
        body: ['Inter', 'Helvetica Neue', 'sans-serif'],
      },
      fontSize: {
        hero: 'clamp(3.5rem, 2rem + 6vw, 7rem)',
        h1: 'clamp(2.5rem, 1.5rem + 4vw, 4.5rem)',
        h2: 'clamp(1.8rem, 1.2rem + 2.5vw, 3rem)',
        h3: 'clamp(1.2rem, 1rem + 1vw, 1.8rem)',
      },
      letterSpacing: {
        tight: '-0.02em',
        wide: '0.12em',
      },
      boxShadow: {
        card: '0 4px 30px rgba(0, 0, 0, 0.4)',
        elevated: '0 8px 50px rgba(0, 0, 0, 0.6)',
        glow: '0 0 40px rgba(201, 168, 76, 0.08)',
      },
      borderRadius: {
        sm: '2px',
        md: '4px',
        lg: '8px',
      },
    },
  },
  plugins: [],
}
