/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
      },
      // --- NEW "SUNRISE" THEME COLORS ---
      colors: {
        primary: {
          light: '#ff7b7b',
          DEFAULT: '#ff5656', // Red
          dark: '#e03a3a',
        },
        secondary: {
          light: '#ffb357',
          DEFAULT: '#ffa239', // Orange
          dark: '#e08b26',
        },
        accent: {
          light: '#fff2a5',
          DEFAULT: '#feee91', // Yellow
          dark: '#fce363',
        },
        sky: {
          light: '#a6ecff',
          DEFAULT: '#8ce4ff', // Blue
          dark: '#6fc9e0',
        }
      },
      // --- END NEW THEME COLORS ---
      keyframes: {
        // ... (your existing keyframes: pulseFeedback, fadeIn, etc.)
        pulseFeedback: {
          '0%, 100%': { transform: 'scale(1)', opacity: '1' },
          '50%': { transform: 'scale(1.05)', opacity: '0.9' },
        },
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        fadeInUp: {
          '0%': { opacity: '0', transform: 'translateY(20px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        pop: {
          '0%, 100%': { transform: 'scale(1)' },
          '50%': { transform: 'scale(1.3)' },
        },
        shake: {
          '0%, 100%': { transform: 'translateX(0)' },
          '25%': { transform: 'translateX(-5px)' },
          '50%': { transform: 'translateX(5px)' },
          '75%': { transform: 'translateX(-5px)' },
        },
        fallFade: {
          '0%': { transform: 'translateY(-10vh) scale(0.8)', opacity: '0' }, // Start above screen
          '25%': { opacity: '0.4' },
          '50%': { opacity: '0.4' },
          '75%': { opacity: '0.4' },
          '100%': { transform: 'translateY(110vh) scale(1.2)', opacity: '0' }, // End below screen
        }
      },
      animation: {
        // ... (your existing animations)
        pulseFeedback: 'pulseFeedback 1s ease-in-out',
        fadeIn: 'fadeIn 0.5s ease-in-out',
        fadeInUp: 'fadeInUp 0.5s ease-out forwards',
        pop: 'pop 0.3s ease-out',
        shake: 'shake 0.4s ease-in-out',
        floatFade: 'fallFade linear infinite', // Still uses 'floatFade', but points to 'fallFade'
      }
    },
  },
  plugins: [],
}