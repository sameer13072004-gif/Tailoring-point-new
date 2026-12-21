/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        obsidian: {
          DEFAULT: '#0E131B',
          dark: '#080C12',
          light: '#141B26',
        },
        ivory: {
          DEFAULT: '#FAF7F2',
          warm: '#F4EFE6',
          muted: '#EAE3D5',
        },
        slate: {
          charcoal: '#1A2230',
          deep: '#151C28',
          card: '#1F293B',
        },
        brass: {
          DEFAULT: '#C5A059',
          hover: '#B59048',
          light: '#D4B475',
          muted: '#8F7238',
          hairline: 'rgba(197, 160, 89, 0.25)',
          glow: 'rgba(197, 160, 89, 0.15)',
        },
        ink: {
          DEFAULT: '#12161F',
          muted: '#4A5568',
        }
      },
      fontFamily: {
        serif: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        sans: ['"Plus Jakarta Sans"', 'system-ui', '-apple-system', 'sans-serif'],
      },
      boxShadow: {
        'brass-glow': '0 0 25px rgba(197, 160, 89, 0.2)',
        'brass-sm': '0 2px 10px rgba(197, 160, 89, 0.15)',
        'luxury': '0 20px 40px -15px rgba(14, 19, 27, 0.1)',
        'card-dark': '0 10px 30px -10px rgba(0, 0, 0, 0.5)',
      },
      animation: {
        'shimmer': 'shimmer 2s infinite linear',
        'fade-in': 'fadeIn 0.5s ease-out forwards',
      },
      keyframes: {
        shimmer: {
          '0%': { transform: 'translateX(-100%)' },
          '100%': { transform: 'translateX(100%)' },
        },
        fadeIn: {
          '0%': { opacity: '0', transform: 'translateY(10px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        }
      }
    },
  },
  plugins: [],
}
