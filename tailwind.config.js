/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        doca: {
          guava: '#a2473f',
          green: '#334827',
          sand: '#eee0c6',
          black: '#1e1e1e',
          gray: '#e9e9e9',
        },
      },
      fontFamily: {
        sans: ['Poppins', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        glow: '0 24px 80px rgba(162, 71, 63, 0.28)',
        frost: '0 30px 110px rgba(238, 224, 198, 0.12)',
        active: '0 18px 48px rgba(238, 224, 198, 0.18), 0 0 34px rgba(162, 71, 63, 0.22)',
      },
      animation: {
        fadeSlide: 'fadeSlide 620ms cubic-bezier(.2,.75,.2,1) both',
        cardFloat: 'cardFloat 7s ease-in-out infinite',
        floatSlow: 'floatSlow 16s ease-in-out infinite',
        floatMedium: 'floatMedium 10s ease-in-out infinite',
        drift: 'drift 20s ease-in-out infinite',
        pulseGlow: 'pulseGlow 4.8s ease-in-out infinite',
        coldParticles: 'coldParticles 18s linear infinite',
      },
      keyframes: {
        fadeSlide: {
          '0%': { opacity: '0', transform: 'translateY(18px) scale(0.975)' },
          '100%': { opacity: '1', transform: 'translateY(0) scale(1)' },
        },
        cardFloat: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-5px)' },
        },
        floatSlow: {
          '0%, 100%': { transform: 'translate3d(0, 0, 0) rotate(-5deg) scale(1)' },
          '50%': { transform: 'translate3d(18px, -26px, 0) rotate(6deg) scale(1.04)' },
        },
        floatMedium: {
          '0%, 100%': { transform: 'translate3d(0, 0, 0) rotate(7deg)' },
          '50%': { transform: 'translate3d(-16px, 18px, 0) rotate(-4deg)' },
        },
        drift: {
          '0%, 100%': { transform: 'translate3d(-2%, 0, 0)' },
          '50%': { transform: 'translate3d(2%, -2%, 0)' },
        },
        pulseGlow: {
          '0%, 100%': { opacity: '0.36', filter: 'blur(28px)' },
          '50%': { opacity: '0.78', filter: 'blur(36px)' },
        },
        coldParticles: {
          '0%': { transform: 'translateY(0)' },
          '100%': { transform: 'translateY(-160px)' },
        },
      },
    },
  },
  plugins: [],
};
