/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        'display': ['Bebas Neue', 'cursive'],
        'mono': ['Space Mono', 'monospace'],
        'tech': ['JetBrains Mono', 'monospace'],
      },
      colors: {
        'neon': {
          'cyan': '#00ffff',
          'magenta': '#ff00ff',
          'yellow': '#ffff00',
        },
        'dark': {
          'bg': '#0a0a0f',
          'card': '#1a1a2e',
          'border': '#2a2a3e',
          'text': '#e0e0e0',
          'muted': '#a0a0a0',
        },
        'accent': {
          'primary': '#ff6b35',
          'secondary': '#f7931e',
          'tertiary': '#00d4ff',
        }
      },
      animation: {
        'glow': 'glow 2s ease-in-out infinite alternate',
        'slide-up': 'slideUp 0.6s cubic-bezier(0.34, 1.56, 0.64, 1)',
        'stagger': 'stagger 0.8s ease-out',
        'float': 'float 4s ease-in-out infinite',
        'pulse-glow': 'pulseGlow 3s ease-in-out infinite',
      },
      keyframes: {
        glow: {
          '0%': { boxShadow: '0 0 20px rgba(255, 107, 53, 0.5)' },
          '100%': { boxShadow: '0 0 30px rgba(255, 107, 53, 0.8)' },
        },
        slideUp: {
          '0%': { transform: 'translateY(100px) rotateX(10deg)', opacity: '0' },
          '100%': { transform: 'translateY(0) rotateX(0)', opacity: '1' },
        },
        stagger: {
          '0%': { transform: 'translateY(50px) scale(0.9)', opacity: '0' },
          '100%': { transform: 'translateY(0) scale(1)', opacity: '1' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-20px)' },
        },
        pulseGlow: {
          '0%, 100%': { boxShadow: '0 0 40px rgba(0, 212, 255, 0.3)' },
          '50%': { boxShadow: '0 0 60px rgba(0, 212, 255, 0.6)' },
        }
      },
      backgroundImage: {
        'mesh-gradient': 'radial-gradient(at 40% 20%, rgba(255, 107, 53, 0.3) 0px, transparent 50%), radial-gradient(at 80% 0%, rgba(0, 212, 255, 0.2) 0px, transparent 50%), radial-gradient(at 0% 50%, rgba(247, 147, 30, 0.2) 0px, transparent 50%)',
        'grid-pattern': 'linear-gradient(rgba(255, 107, 53, 0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255, 107, 53, 0.1) 1px, transparent 1px)',
      },
      backgroundSize: {
        'grid': '50px 50px',
      },
      boxShadow: {
        'neon-cyan': '0 0 20px rgba(0, 212, 255, 0.5), 0 0 40px rgba(0, 212, 255, 0.3)',
        'neon-orange': '0 0 20px rgba(255, 107, 53, 0.5), 0 0 40px rgba(255, 107, 53, 0.3)',
      }
    },
  },
  plugins: [],
}
