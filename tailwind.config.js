/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      fontFamily: {
        display: ['"Manrope"', 'system-ui', 'sans-serif'],
        sans: ['"Inter"', 'system-ui', 'sans-serif'],
        mono: ['"Inter"', 'ui-monospace', 'monospace'],
      },
      colors: {
        ink: {
          DEFAULT: '#121318',
          950: '#0C0D10',
          900: '#121318',
          800: '#1A1C22',
          700: '#25272F',
          600: '#3A3D47',
        },
        paper: {
          DEFAULT: '#F5F2ED',
          50: '#FAF9F7',
          100: '#F5F2ED',
          200: '#EAE6DF',
          300: '#D9D4CA',
        },
        sand: {
          DEFAULT: '#C9A87C',
          light: '#D8BE98',
          dark: '#A8895C',
          muted: '#B89B74',
        },
        stone: {
          DEFAULT: '#8A8A85',
          light: '#A8A8A3',
        }
      },
      letterSpacing: {
        'tight-display': '-0.03em',
        'wide-label': '0.18em',
      },
      transitionTimingFunction: {
        'out-expo': 'cubic-bezier(0.16, 1, 0.3, 1)',
      },
      keyframes: {
        'fade-up': {
          '0%': { opacity: '0', transform: 'translateY(24px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        'line-grow': {
          '0%': { transform: 'scaleX(0)' },
          '100%': { transform: 'scaleX(1)' },
        },
        marquee: {
          '0%': { transform: 'translateX(0%)' },
          '100%': { transform: 'translateX(-50%)' },
        }
      },
      animation: {
        'fade-up': 'fade-up 0.8s cubic-bezier(0.16, 1, 0.3, 1) both',
        'line-grow': 'line-grow 1s cubic-bezier(0.16, 1, 0.3, 1) both',
        marquee: 'marquee 30s linear infinite',
      },
    },
  },
  plugins: [],
}
