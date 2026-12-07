/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        // Deep Midnight Cinema Obsidian
        background: {
          DEFAULT: '#07070C',
          secondary: '#10111B',
          tertiary: '#181A2A',
          card: 'rgba(16, 17, 27, 0.78)',
        },
        // Crisp Cool Porcelain Text
        primary: {
          DEFAULT: '#F5F7FA',
          muted: '#9CA3B4',
          dark: '#6B7280',
        },
        // Modern Vivid Orchid Magenta
        accent: {
          DEFAULT: '#D946EF',
          light: '#E879F9',
          dark: '#A21CAF',
          plum: '#6D28D9',
          glow: 'rgba(217, 70, 239, 0.32)',
        },
        // Royal Cinema Violet
        plum: {
          DEFAULT: '#7C3AED',
          dark: '#4C1D95',
          light: '#A855F7',
          glow: 'rgba(124, 58, 237, 0.35)',
        },
        // Aurora Mint-Teal Accent
        teal: {
          DEFAULT: '#14B8A6',
          light: '#2DD4BF',
          dark: '#0F766E',
          glow: 'rgba(20, 184, 166, 0.28)',
        },
        glass: {
          bg: 'rgba(245, 247, 250, 0.04)',
          'bg-hover': 'rgba(245, 247, 250, 0.08)',
          'bg-active': 'rgba(217, 70, 239, 0.16)',
          border: 'rgba(245, 247, 250, 0.11)',
          'border-hover': 'rgba(217, 70, 239, 0.42)',
          'border-accent': 'rgba(232, 121, 249, 0.55)',
          'border-teal': 'rgba(45, 212, 191, 0.45)',
        },
      },
      fontFamily: {
        sans: ['Plus Jakarta Sans', 'Inter', 'sans-serif'],
        display: ['Plus Jakarta Sans', 'sans-serif'],
      },
      backdropBlur: {
        xs: '2px',
        glass: '16px',
        'glass-heavy': '24px',
      },
      boxShadow: {
        'glass-sm': '0 4px 16px 0 rgba(4, 4, 9, 0.55)',
        'glass-md': '0 8px 32px 0 rgba(4, 4, 9, 0.65)',
        'glass-lg': '0 12px 48px 0 rgba(4, 4, 9, 0.8)',
        'glow-accent': '0 0 36px -5px rgba(217, 70, 239, 0.42)',
        'glow-plum': '0 0 36px -5px rgba(124, 58, 237, 0.45)',
        'glow-teal': '0 0 36px -5px rgba(20, 184, 166, 0.35)',
      },
      animation: {
        'pulse-slow': 'pulse 6s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'float-slow': 'float 8s ease-in-out infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' },
        },
      },
    },
  },
  plugins: [],
};
