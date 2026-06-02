/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        game: ['"Nunito"', 'system-ui', 'sans-serif'],
      },
      animation: {
        'bounce-in': 'bounceIn 0.4s ease-out',
        'shake': 'shake 0.5s ease-in-out',
        'fade-out': 'fadeOut 0.5s ease-out forwards',
        'pop': 'pop 0.3s ease-out',
        'float': 'float 6s ease-in-out infinite',
        'combo-pop': 'comboPop 0.6s ease-out forwards',
        'sparkle': 'sparkle 0.8s ease-out forwards',
        'tile-hint': 'tileHint 0.8s ease-in-out infinite',
        'slide-up': 'slideUp 0.6s ease-out',
        'drift-right': 'driftRight 30s linear infinite',
      },
      keyframes: {
        bounceIn: {
          '0%': { transform: 'scale(0)', opacity: '0' },
          '50%': { transform: 'scale(1.15)' },
          '100%': { transform: 'scale(1)', opacity: '1' },
        },
        shake: {
          '0%, 100%': { transform: 'translateX(0)' },
          '20%': { transform: 'translateX(-4px)' },
          '40%': { transform: 'translateX(4px)' },
          '60%': { transform: 'translateX(-4px)' },
          '80%': { transform: 'translateX(4px)' },
        },
        fadeOut: {
          '0%': { transform: 'scale(1)', opacity: '1' },
          '50%': { transform: 'scale(1.2)', opacity: '0.6' },
          '100%': { transform: 'scale(0)', opacity: '0' },
        },
        pop: {
          '0%': { transform: 'scale(1)' },
          '50%': { transform: 'scale(1.2)' },
          '100%': { transform: 'scale(1)' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0) rotate(0deg)' },
          '50%': { transform: 'translateY(-20px) rotate(5deg)' },
        },
        comboPop: {
          '0%': { transform: 'scale(0) rotate(-10deg)', opacity: '0' },
          '60%': { transform: 'scale(1.3) rotate(5deg)', opacity: '1' },
          '100%': { transform: 'scale(1) rotate(0deg)', opacity: '1' },
        },
        sparkle: {
          '0%': { transform: 'scale(0) rotate(0deg)', opacity: '1' },
          '100%': { transform: 'scale(1.5) rotate(180deg)', opacity: '0' },
        },
        tileHint: {
          '0%, 100%': { boxShadow: '0 0 0 0 rgba(255, 215, 0, 0)' },
          '50%': { boxShadow: '0 0 12px 4px rgba(255, 215, 0, 0.6)' },
        },
        slideUp: {
          '0%': { transform: 'translateY(30px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
        driftRight: {
          '0%': { transform: 'translateX(-120px)' },
          '100%': { transform: 'translateX(calc(100vw + 120px))' },
        },
        driftLeft: {
          '0%': { transform: 'translateX(calc(100vw + 120px))' },
          '100%': { transform: 'translateX(-120px)' },
        },
        driftDiagonal: {
          '0%': { transform: 'translate(-120px, 0)' },
          '25%': { transform: 'translate(25vw, -30px)' },
          '50%': { transform: 'translate(50vw, 10px)' },
          '75%': { transform: 'translate(75vw, -20px)' },
          '100%': { transform: 'translate(calc(100vw + 120px), 0)' },
        },
        driftSlow: {
          '0%': { transform: 'translate(-120px, 0) rotate(0deg)' },
          '50%': { transform: 'translate(50vw, -15px) rotate(8deg)' },
          '100%': { transform: 'translate(calc(100vw + 120px), 0) rotate(0deg)' },
        },
      },
      colors: {
        pastel: {
          blue: '#B8D4E3',
          pink: '#F2C4CE',
          green: '#B8E0D2',
          yellow: '#F5E6A3',
          purple: '#D4B8E0',
          orange: '#F5CEB8',
        },
        warm: {
          cream: '#FFF8F0',
          peach: '#FFE8D6',
          blush: '#FFD6C0',
          sand: '#F5E6D3',
          cocoa: '#8B7355',
          amber: '#D4A574',
        },
      },
      boxShadow: {
        'warm': '0 4px 14px -2px rgba(180, 130, 90, 0.15)',
        'warm-lg': '0 8px 28px -4px rgba(180, 130, 90, 0.2)',
        'glow': '0 0 20px rgba(255, 180, 120, 0.3)',
      },
    },
  },
  plugins: [],
}
