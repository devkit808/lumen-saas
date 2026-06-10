import type { Config } from 'tailwindcss'

const config: Config = {
  content: ['./src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['var(--font-jakarta)', 'system-ui', 'sans-serif'],
      },
      colors: {
        paper:   '#f9f8f6',
        ink:     '#0c0c0c',
        'ink-80':'rgba(12,12,12,0.8)',
        'ink-40':'rgba(12,12,12,0.4)',
        'ink-15':'rgba(12,12,12,0.08)',
        sun:     '#ff5c00',
        'sun-l': '#ff8040',
        'sun-bg':'rgba(255,92,0,0.08)',
        'sun-br':'rgba(255,92,0,0.2)',
        chalk:   '#f9f8f6',
        'chalk-50':'rgba(249,248,246,0.5)',
        'chalk-20':'rgba(249,248,246,0.2)',
      },
      boxShadow: {
        sun: '0 0 40px rgba(255,92,0,0.2)',
        up:  '0 -2px 20px rgba(0,0,0,0.06)',
      },
      keyframes: {
        'bar-grow': {
          from: { transform: 'scaleY(0)' },
          to:   { transform: 'scaleY(1)' },
        },
        'line-draw': {
          from: { strokeDashoffset: '1000' },
          to:   { strokeDashoffset: '0' },
        },
        'fade-up': {
          from: { opacity: '0', transform: 'translateY(24px)' },
          to:   { opacity: '1', transform: 'translateY(0)' },
        },
        'fade-in': {
          from: { opacity: '0' },
          to:   { opacity: '1' },
        },
        'ticker': {
          from: { transform: 'translateX(0)' },
          to:   { transform: 'translateX(-50%)' },
        },
        'count-up': {
          from: { opacity: '0', transform: 'translateY(12px)' },
          to:   { opacity: '1', transform: 'translateY(0)' },
        },
        'border-draw': {
          '0%':   { backgroundSize: '0% 2px, 2px 0%, 0% 2px, 2px 0%' },
          '25%':  { backgroundSize: '100% 2px, 2px 0%, 0% 2px, 2px 0%' },
          '50%':  { backgroundSize: '100% 2px, 2px 100%, 0% 2px, 2px 0%' },
          '75%':  { backgroundSize: '100% 2px, 2px 100%, 100% 2px, 2px 0%' },
          '100%': { backgroundSize: '100% 2px, 2px 100%, 100% 2px, 2px 100%' },
        },
      },
      animation: {
        'bar-grow':   'bar-grow 0.9s cubic-bezier(0.22,1,0.36,1) both',
        'fade-up':    'fade-up 0.7s ease both',
        'fade-in':    'fade-in 0.6s ease both',
        'ticker':     'ticker 30s linear infinite',
        'count-up':   'count-up 0.6s ease both',
        'line-draw':  'line-draw 2s ease both',
      },
    },
  },
  plugins: [],
}
export default config
