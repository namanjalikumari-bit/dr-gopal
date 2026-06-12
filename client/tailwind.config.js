/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          50: '#EFFAF8',
          100: '#D7F2EE',
          200: '#ADE3DC',
          500: '#11867A',
          600: '#0D6F65',
          700: '#0A5B53',
          800: '#084A44',
          900: '#053632',
        },
        ink: '#1C2B2A',
        mist: '#F6FAF9',
        saffron: '#E8842C',
        wa: '#25D366',
      },
      fontFamily: {
        display: ['Lora', 'Georgia', 'serif'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        card: '0 1px 2px rgba(5,54,50,0.06), 0 8px 24px rgba(5,54,50,0.08)',
      },
      keyframes: {
        fadeInUp: {
          '0%': { opacity: '0', transform: 'translateY(16px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideInRight: {
          '0%': { opacity: '0', transform: 'translateX(28px)' },
          '100%': { opacity: '1', transform: 'translateX(0)' },
        },
        slideInLeft: {
          '0%': { opacity: '0', transform: 'translateX(-28px)' },
          '100%': { opacity: '1', transform: 'translateX(0)' },
        },
        pulseSoft: {
          '0%, 100%': { boxShadow: '0 0 0 0 rgba(17,134,122,0.35)' },
          '50%': { boxShadow: '0 0 0 8px rgba(17,134,122,0)' },
        },
      },
      animation: {
        'fade-in-up': 'fadeInUp 0.6s ease-out both',
        'fade-in': 'fadeIn 0.7s ease-out both',
        'slide-in-right': 'slideInRight 0.7s ease-out both',
        'slide-in-left': 'slideInLeft 0.7s ease-out both',
        'pulse-soft': 'pulseSoft 2.6s ease-in-out infinite',
      },
    },
  },
  plugins: [],
};
