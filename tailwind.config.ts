import type { Config } from 'tailwindcss'

const config: Config = {
  darkMode: ['class'],
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      fontFamily: {
        display: ['Clash Display', 'DM Sans', 'sans-serif'],
        body: ['DM Sans', 'system-ui', 'sans-serif'],
      },
      colors: {
        brand: {
          navy: '#1E3A5F',
          'navy-hover': '#162D4A',
          amber: '#F59E0B',
          emerald: '#10B981',
        },
        surface: {
          DEFAULT: '#FFFFFF',
          alt: '#F8F9FB',
        },
        content: {
          DEFAULT: '#0D0D0D',
          muted: '#4B5563',
          caption: '#9CA3AF',
        },
      },
      borderRadius: {
        card: '12px',
        lg: '0.5rem',
        md: '0.375rem',
        sm: '0.25rem',
      },
      boxShadow: {
        card: '0 1px 3px rgba(0,0,0,0.08), 0 4px 16px rgba(0,0,0,0.04)',
        'card-hover': '0 4px 12px rgba(0,0,0,0.1), 0 8px 32px rgba(0,0,0,0.06)',
      },
      transitionDuration: {
        hover: '200ms',
        page: '400ms',
      },
    },
  },
  plugins: [require('tailwindcss-animate')],
}

export default config
