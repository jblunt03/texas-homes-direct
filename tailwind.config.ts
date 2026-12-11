import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        // Brand tokens (sampled from the logo).
        navy: {
          DEFAULT: '#002060',
          dark: '#001C5C',
          50: '#F7F8FB',
          100: '#E8ECF5',
          200: '#C7D0E6',
          300: '#97A6CC',
          400: '#5D73A8',
          500: '#2B4686',
          600: '#143572',
          700: '#002060',
          800: '#001C5C',
          900: '#00133D',
        },
        red: {
          DEFAULT: '#C20834',
          dark: '#A00629',
        },
        // Legacy aliases so pages not yet redesigned keep compiling; they now resolve to brand colors.
        gold: { DEFAULT: '#C20834', 500: '#C20834', 600: '#A00629', 700: '#A00629' },
        accent: { DEFAULT: '#C20834', 500: '#C20834', 600: '#A00629', 700: '#A00629' },
      },
      // Both point at the design system's --font-sans stack (app/globals.css),
      // the one every other sans-serif element on the site uses. They used to
      // read next/font's --font-inter / --font-montserrat, but in Vercel builds
      // the <html> class and the CSS get different next/font hashes, so those
      // variables were never defined, the whole font-family declaration was
      // invalid, and body text fell back to the browser default serif.
      fontFamily: {
        sans: ['var(--font-sans)'],
        display: ['var(--font-sans)'],
      },
      backgroundImage: {
        'navy-gradient':
          'linear-gradient(135deg, #001C5C 0%, #002060 60%, #00133D 100%)',
        'gold-gradient': 'linear-gradient(135deg, #C20834 0%, #A00629 100%)',
      },
      boxShadow: {
        'gold-glow': '0 0 0 3px rgba(194, 8, 52, 0.25)',
        card: '0 4px 24px rgba(0, 32, 96, 0.08)',
        'card-hover': '0 12px 36px rgba(0, 32, 96, 0.16)',
      },
      animation: {
        'fade-in': 'fadeIn 0.4s ease-out',
        'slide-up': 'slideUp 0.5s ease-out',
        'bounce-slow': 'bounce 2s infinite',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { opacity: '0', transform: 'translateY(20px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
      },
    },
  },
  plugins: [],
}

export default config
