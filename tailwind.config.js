/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        // ── Dark mode ──────────────────────────────────────
        dark: {
          900: '#111113',
          800: '#171719',
          700: '#202024',
          600: '#29282B',
          500: '#343337',
          400: '#46444A',
        },
        // ── Rose gold palette ──────────────────────────────
        rose: {
          gold:    '#A87969',
          light:   '#D9B4A7',
          soft:    '#E8CFC5',
          deep:    '#8B5E50',
          pale:    '#F2E4DD',
        },
        // ── Light mode ─────────────────────────────────────
        light: {
          900: '#FAF8F6',
          800: '#F0EBE7',
          700: '#E8E0DB',
          600: '#FFFFFF',
        },
        // ── Text ───────────────────────────────────────────
        ink: {
          primary:   '#F8F4F1',
          secondary: '#BDB5B1',
          muted:     '#857F7C',
          dark:      '#252225',
          mid:       '#716965',
        },
      },
      fontFamily: {
        signature: ['"Great Vibes"', 'cursive'],
        display:   ['"Cormorant Garamond"', 'Georgia', 'serif'],
        heading:   ['Montserrat', 'sans-serif'],
        label:     ['"Josefin Sans"', 'sans-serif'],
        body:      ['"DM Sans"', 'system-ui', 'sans-serif'],
        mono:      ['"JetBrains Mono"', 'monospace'],
      },
      backgroundImage: {
        'rose-gradient':    'linear-gradient(135deg, #A87969 0%, #D9B4A7 50%, #A87969 100%)',
        'rose-subtle':      'linear-gradient(135deg, rgba(168,121,105,0.15) 0%, rgba(217,180,167,0.08) 100%)',
        'dark-gradient':    'linear-gradient(135deg, #171719 0%, #202024 100%)',
        'card-gradient':    'linear-gradient(135deg, #29282B 0%, #202024 100%)',
        'hero-gradient':    'radial-gradient(ellipse at 70% 50%, rgba(168,121,105,0.12) 0%, transparent 60%), radial-gradient(ellipse at 30% 80%, rgba(168,121,105,0.06) 0%, transparent 50%)',
        'hero-gradient-lt': 'radial-gradient(ellipse at 70% 50%, rgba(168,121,105,0.10) 0%, transparent 60%), radial-gradient(ellipse at 30% 80%, rgba(168,121,105,0.05) 0%, transparent 50%)',
      },
      boxShadow: {
        'rose-sm':  '0 2px 12px rgba(168,121,105,0.18)',
        'rose-md':  '0 4px 24px rgba(168,121,105,0.22)',
        'rose-lg':  '0 8px 48px rgba(168,121,105,0.28)',
        'rose-xl':  '0 16px 64px rgba(168,121,105,0.32)',
        'dark-sm':  '0 2px 12px rgba(0,0,0,0.3)',
        'dark-md':  '0 4px 24px rgba(0,0,0,0.4)',
        'dark-lg':  '0 8px 48px rgba(0,0,0,0.5)',
      },
      animation: {
        'float':     'float 6s ease-in-out infinite',
        'float-slow':'float 9s ease-in-out infinite',
        'fade-up':   'fadeUp 0.7s ease-out both',
        'fade-in':   'fadeIn 0.5s ease-out both',
        'shimmer':   'shimmer 2.5s linear infinite',
        'pulse-soft':'pulseSoft 3s ease-in-out infinite',
      },
      keyframes: {
        float: {
          '0%,100%': { transform: 'translateY(0px)' },
          '50%':     { transform: 'translateY(-16px)' },
        },
        fadeUp: {
          from: { opacity: '0', transform: 'translateY(28px)' },
          to:   { opacity: '1', transform: 'translateY(0)' },
        },
        fadeIn: {
          from: { opacity: '0' },
          to:   { opacity: '1' },
        },
        shimmer: {
          '0%':   { backgroundPosition: '-200% center' },
          '100%': { backgroundPosition: '200% center' },
        },
        pulseSoft: {
          '0%,100%': { opacity: '0.6' },
          '50%':     { opacity: '1' },
        },
      },
    },
  },
  plugins: [],
}
