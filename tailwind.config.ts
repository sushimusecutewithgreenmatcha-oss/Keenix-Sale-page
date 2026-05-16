import type { Config } from 'tailwindcss'

export default {
  content: [
    './components/**/*.{js,vue,ts}',
    './layouts/**/*.vue',
    './pages/**/*.vue',
    './plugins/**/*.{js,ts}',
    './app.vue',
    './error.vue',
  ],
  theme: {
    extend: {
      fontFamily: {
        sans:    ['Inter', 'Noto Sans Thai', 'system-ui', 'sans-serif'],
        display: ['Outfit', 'system-ui', 'sans-serif'],
        thai:    ['Noto Sans Thai', 'sans-serif'],
      },
      colors: {
        brand: {
          '50':  '#ecfeff',
          '100': '#cffafe',
          '200': '#a5f3fc',
          '300': '#67e8f9',
          '400': '#22d3ee',
          '500': '#06b6d4',
          '600': '#0891b2',
          '700': '#0e7490',
          '800': '#155e75',
          '900': '#164e63',
          '950': '#083344',
        },
        mint: {
          '50':  '#f0fdfa',
          '100': '#ccfbf1',
          '200': '#99f6e4',
          '300': '#5eead4',
          '400': '#2dd4bf',
          '500': '#14b8a6',
          '600': '#0d9488',
          '700': '#0f766e',
        },
        sage: {
          '50':  '#f0fdf4',
          '100': '#dcfce7',
          '200': '#bbf7d0',
          '300': '#86efac',
          '400': '#4ade80',
          '500': '#22c55e',
          '600': '#16a34a',
          '700': '#15803d',
        },
      },
      borderRadius: {
        '4xl': '2rem',
        '5xl': '2.5rem',
      },
      boxShadow: {
        'card':        '0 1px 3px 0 rgb(0 0 0 / 0.05), 0 1px 2px -1px rgb(0 0 0 / 0.05)',
        'card-hover':  '0 8px 24px -4px rgb(8 145 178 / 0.12), 0 2px 6px -2px rgb(0 0 0 / 0.06)',
        'section':     '0 20px 60px -10px rgb(8 145 178 / 0.12)',
        'glow':        '0 0 50px rgb(8 145 178 / 0.18)',
        'glow-lg':     '0 0 80px rgb(8 145 178 / 0.22)',
        'inner-glow':  'inset 0 1px 0 0 rgb(255 255 255 / 0.8)',
        'doctor':      '0 4px 16px -2px rgb(8 145 178 / 0.1), 0 2px 8px -2px rgb(0 0 0 / 0.04)',
      },
      animation: {
        'fade-up':    'fadeUp 0.65s cubic-bezier(0.22, 1, 0.36, 1) both',
        'fade-in':    'fadeIn 0.4s ease both',
        'slide-in':   'slideIn 0.5s cubic-bezier(0.22, 1, 0.36, 1) both',
        'float':      'float 7s ease-in-out infinite',
        'float-slow': 'float 10s ease-in-out infinite',
        'pulse-glow': 'pulseGlow 2.5s ease-in-out infinite',
        'shimmer':    'shimmer 2s linear infinite',
        'spin-slow':  'spin 8s linear infinite',
      },
      keyframes: {
        fadeUp: {
          '0%':   { opacity: '0', transform: 'translateY(24px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        fadeIn: {
          '0%':   { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideIn: {
          '0%':   { opacity: '0', transform: 'translateX(-12px)' },
          '100%': { opacity: '1', transform: 'translateX(0)' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%':      { transform: 'translateY(-10px)' },
        },
        pulseGlow: {
          '0%, 100%': { boxShadow: '0 0 20px rgb(8 145 178 / 0.15)' },
          '50%':      { boxShadow: '0 0 40px rgb(8 145 178 / 0.35)' },
        },
        shimmer: {
          '0%':   { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
      },
      backgroundImage: {
        'hero-gradient':    'linear-gradient(160deg, #ecfeff 0%, #f0fdfa 30%, #ffffff 65%, #f8fafc 100%)',
        'cta-gradient':     'linear-gradient(135deg, #164e63 0%, #0e7490 35%, #0891b2 70%, #06b6d4 100%)',
        'card-gradient':    'linear-gradient(135deg, #f0fdfa 0%, #ffffff 100%)',
        'section-gradient': 'linear-gradient(180deg, #ffffff 0%, #f0fdfa 50%, #ffffff 100%)',
        'mint-gradient':    'linear-gradient(135deg, #f0fdfa 0%, #ccfbf1 100%)',
        'shimmer-gradient': 'linear-gradient(90deg, transparent 0%, rgb(255 255 255 / 0.4) 50%, transparent 100%)',
      },
      transitionTimingFunction: {
        'spring':  'cubic-bezier(0.34, 1.56, 0.64, 1)',
        'smooth':  'cubic-bezier(0.22, 1, 0.36, 1)',
      },
      spacing: {
        '18': '4.5rem',
        '22': '5.5rem',
        '26': '6.5rem',
        '30': '7.5rem',
      },
    },
  },
  plugins: [],
} satisfies Config
