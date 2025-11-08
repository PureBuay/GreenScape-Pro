// path: tailwind.config.js
/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './app/**/*.{js,jsx}',
    './components/**/*.{js,jsx}',
    './lib/**/*.{js,jsx}',
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        /* Vibrant, premium jewel-tones + elegant neutrals */
        primary: {
          DEFAULT: '#0FBBAE',    // vibrant teal (brand)
          light: '#66E6D0',      // airy teal for highlights
          dark: '#0A8270',       // deep teal for contrast
        },
        secondary: {
          DEFAULT: '#F5C55A',    // warm gold (accent / CTAs)
          light: '#FFE7A8',
          dark: '#C78F2E',
        },
        accent: {
          DEFAULT: '#FF6B61',    // coral pop for micro-interactions
          light: '#FF978F',
          dark: '#D44C45',
        },
        neutral: {
          900: '#071025',        // rich near-black for dark surfaces / text
          800: '#0F1724',
          700: '#243447',
          500: '#6B7280',        // muted text / secondary copy
          300: '#CBD5E1',        // subtle borders / dividers
          100: '#F1F5F9',        // light surfaces
        },
        background: {
          light: '#FFF8F1',      // warm cream background for a premium feel
          dark: '#071025',       // deep navy/ink for dark mode
        },
        surface: {
          DEFAULT: '#FFFFFF',    // card / sheet background (light mode)
          muted: '#FBFAF8',      // slightly off-white surfaces
        },
        text: {
          DEFAULT: '#071025',    // primary text (dark navy)
          light: '#6B7280',      // secondary text
          inverted: '#FFFFFF',   // text on dark surfaces
        },
        muted: '#C9D1C0',       // keep a soft green-gray for subtle UI elements
        success: '#16A34A',     // green (success)
        warning: '#F59E0B',     // amber (warning)
        danger: '#EF4444',      // red (errors)
      },
      fontFamily: {
        sans: ['var(--font-poppins)', 'system-ui', 'sans-serif'],
        display: ['var(--font-poppins)', 'Georgia', 'serif'],
      },
      animation: {
        // Existing animations
        'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'float-slow': 'float 6s ease-in-out infinite',
        
        // New custom animations for modern homepage
        'ken-burns': 'ken-burns 20s ease-in-out infinite alternate',
        'gradient': 'gradient 3s ease infinite',
        'float': 'float 3s ease-in-out infinite',
        'float-delayed': 'float-delayed 4s ease-in-out infinite',
        'scroll-indicator': 'scroll-indicator 1.5s ease-in-out infinite',
        'blob': 'blob 7s infinite',
        'spin-slow': 'spin-slow 20s linear infinite',
        'spin-reverse': 'spin-reverse 15s linear infinite',
        'fade-in-down': 'fade-in-down 0.8s ease-out',
        'fade-in-up': 'fade-in-up 0.8s ease-out',
        'scale-in': 'scale-in 0.5s ease-out',
        'slide-in-left': 'slide-in-left 0.6s ease-out',
        'slide-in-right': 'slide-in-right 0.6s ease-out',
      },
      keyframes: {
        // Existing keyframe
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-6px)' },
        },
        
        // New custom keyframes
        'ken-burns': {
          '0%, 100%': { transform: 'scale(1)' },
          '50%': { transform: 'scale(1.1)' },
        },
        'gradient': {
          '0%, 100%': { 
            'background-position': '0% 50%' 
          },
          '50%': { 
            'background-position': '100% 50%' 
          },
        },
        'float-delayed': {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-30px)' },
        },
        'scroll-indicator': {
          '0%': { 
            transform: 'translateY(0)',
            opacity: '1'
          },
          '100%': { 
            transform: 'translateY(10px)',
            opacity: '0'
          },
        },
        'blob': {
          '0%, 100%': { 
            transform: 'translate(0, 0) scale(1)' 
          },
          '33%': { 
            transform: 'translate(30px, -50px) scale(1.1)' 
          },
          '66%': { 
            transform: 'translate(-20px, 20px) scale(0.9)' 
          },
        },
        'spin-slow': {
          'from': { transform: 'rotate(0deg)' },
          'to': { transform: 'rotate(360deg)' },
        },
        'spin-reverse': {
          'from': { transform: 'rotate(360deg)' },
          'to': { transform: 'rotate(0deg)' },
        },
        'fade-in-down': {
          '0%': {
            opacity: '0',
            transform: 'translateY(-20px)',
          },
          '100%': {
            opacity: '1',
            transform: 'translateY(0)',
          },
        },
        'fade-in-up': {
          '0%': {
            opacity: '0',
            transform: 'translateY(20px)',
          },
          '100%': {
            opacity: '1',
            transform: 'translateY(0)',
          },
        },
        'scale-in': {
          '0%': {
            opacity: '0',
            transform: 'scale(0.9)',
          },
          '100%': {
            opacity: '1',
            transform: 'scale(1)',
          },
        },
        'slide-in-left': {
          '0%': {
            opacity: '0',
            transform: 'translateX(-30px)',
          },
          '100%': {
            opacity: '1',
            transform: 'translateX(0)',
          },
        },
        'slide-in-right': {
          '0%': {
            opacity: '0',
            transform: 'translateX(30px)',
          },
          '100%': {
            opacity: '1',
            transform: 'translateX(0)',
          },
        },
      },
      boxShadow: {
        'card-lg': '0 10px 30px rgba(7,16,37,0.12)',
        'elevated': '0 14px 50px rgba(15,27,36,0.18)',
        'glow': '0 0 20px rgba(15, 187, 174, 0.3)',
        'glow-accent': '0 0 20px rgba(255, 107, 97, 0.3)',
        'inner-lg': 'inset 0 2px 8px rgba(0, 0, 0, 0.06)',
      },
      backdropBlur: {
        xs: '2px',
      },
      transitionTimingFunction: {
        'bounce-in': 'cubic-bezier(0.68, -0.55, 0.265, 1.55)',
        'smooth': 'cubic-bezier(0.4, 0, 0.2, 1)',
      },
      transitionDuration: {
        '400': '400ms',
        '600': '600ms',
        '800': '800ms',
        '2000': '2000ms',
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
        'gradient-conic': 'conic-gradient(from 180deg at 50% 50%, var(--tw-gradient-stops))',
      },
      spacing: {
        '128': '32rem',
        '144': '36rem',
      },
      borderRadius: {
        '4xl': '2rem',
      },
      zIndex: {
        '60': '60',
        '70': '70',
        '80': '80',
        '90': '90',
        '100': '100',
      },
    },
  },
  plugins: [],
};
