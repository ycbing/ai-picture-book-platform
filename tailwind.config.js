/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // 糖果色主色板
        candy: {
          pink: {
            DEFAULT: '#FF8FAB',
            light: '#FFB8C9',
            dark: '#E86B8A',
          },
          mint: {
            DEFAULT: '#7DDDB3',
            light: '#A8EAD0',
            dark: '#5BC99A',
          },
          lemon: {
            DEFAULT: '#FFE066',
            light: '#FFEB99',
            dark: '#F5D23B',
          },
          lavender: {
            DEFAULT: '#C4A8FF',
            light: '#DBC9FF',
            dark: '#A67FFF',
          },
          sky: {
            DEFAULT: '#7DD3FC',
            light: '#A5E1FD',
            dark: '#4FC3F7',
          },
          peach: {
            DEFAULT: '#FFAB91',
            light: '#FFCCBC',
            dark: '#FF8A65',
          },
        },
        // 中性色
        text: {
          primary: '#4A4458',
          secondary: '#8E8A9D',
          tertiary: '#B8B4C4',
        },
        // 背景色
        cream: {
          DEFAULT: '#FFFEF9',
          dark: '#FFF9F5',
        },
        // 错误色
        error: {
          DEFAULT: '#FF8A80',
          light: 'rgba(255, 138, 128, 0.1)',
        },
      },
      fontFamily: {
        display: ['Quicksand', 'Nunito', 'system-ui', 'sans-serif'],
        sans: ['-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'Roboto', 'sans-serif'],
      },
      borderRadius: {
        'kawaii-sm': '8px',
        'kawaii-md': '12px',
        'kawaii-lg': '16px',
        'kawaii-xl': '20px',
        'kawaii-2xl': '24px',
      },
      boxShadow: {
        'kawaii-sm': '0 1px 2px rgba(74, 68, 88, 0.04), 0 2px 4px rgba(74, 68, 88, 0.02)',
        'kawaii-md': '0 2px 4px rgba(74, 68, 88, 0.04), 0 4px 8px rgba(74, 68, 88, 0.04)',
        'kawaii-lg': '0 4px 8px rgba(74, 68, 88, 0.04), 0 8px 16px rgba(74, 68, 88, 0.06)',
        'kawaii-xl': '0 8px 16px rgba(74, 68, 88, 0.06), 0 16px 32px rgba(74, 68, 88, 0.08)',
        'kawaii-hover': '0 6px 12px rgba(74, 68, 88, 0.08), 0 12px 24px rgba(74, 68, 88, 0.06)',
        'kawaii-pink': '0 4px 12px rgba(255, 143, 171, 0.3)',
        'kawaii-mint': '0 4px 12px rgba(125, 221, 179, 0.3)',
        'kawaii-lavender': '0 4px 12px rgba(196, 168, 255, 0.3)',
      },
      animation: {
        'bounce-in': 'bounceIn 0.4s cubic-bezier(0.34, 1.56, 0.64, 1)',
        'fade-in-up': 'fadeInUp 0.3s cubic-bezier(0.23, 1, 0.32, 1)',
        'gentle-wobble': 'gentleWobble 2s ease-in-out infinite',
        'bounce-loading': 'bounceLoading 1.4s infinite ease-in-out both',
      },
      keyframes: {
        bounceIn: {
          '0%': { opacity: '0', transform: 'scale(0.95) translateY(8px)' },
          '60%': { transform: 'scale(1.02) translateY(-2px)' },
          '100%': { opacity: '1', transform: 'scale(1) translateY(0)' },
        },
        fadeInUp: {
          from: { opacity: '0', transform: 'translateY(12px)' },
          to: { opacity: '1', transform: 'translateY(0)' },
        },
        gentleWobble: {
          '0%, 100%': { transform: 'rotate(-2deg)' },
          '50%': { transform: 'rotate(2deg)' },
        },
        bounceLoading: {
          '0%, 80%, 100%': { transform: 'scale(0.6)', opacity: '0.5' },
          '40%': { transform: 'scale(1)', opacity: '1' },
        },
      },
      transitionTimingFunction: {
        'kawaii-bounce': 'cubic-bezier(0.34, 1.56, 0.64, 1)',
        'kawaii-bounce-soft': 'cubic-bezier(0.25, 1.25, 0.5, 1)',
        'kawaii-out': 'cubic-bezier(0.25, 0.46, 0.45, 0.94)',
        'kawaii-out-soft': 'cubic-bezier(0.23, 1, 0.32, 1)',
      },
    },
  },
  plugins: [],
}