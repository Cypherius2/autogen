/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        mono: ['JetBrains Mono', 'ui-monospace', 'monospace'],
      },
      colors: {
        // Dark theme palette
        dark: {
          page: '#000000',
          surface: {
            primary: '#111111',
            secondary: '#1C1C1C',
          },
          border: '#2D2D2D',
        },
        // Light theme palette
        light: {
          page: '#F8F9FA',
          surface: {
            primary: '#FFFFFF',
            secondary: '#F1F3F5',
          },
          border: '#E9ECEF',
        },
        // Brand colors
        primary: {
          100: '#A7F3D0',
          500: '#14B8A6',
          700: '#0D9488',
        },
        // Text colors
        text: {
          primary: {
            dark: '#E4E4E7',
            light: '#18181B',
          },
          secondary: {
            dark: '#A1A1AA',
            light: '#71717A',
          },
          disabled: {
            dark: '#52525B',
            light: '#D4D4D8',
          }
        },
        // Semantic colors
        success: '#22C55E',
        warning: '#F59E0B',
        error: '#EF4444',
        info: '#3B82F6',
      },
      spacing: {
        'xs': '8px',
        'sm': '12px',
        'md': '16px',
        'lg': '24px',
        'xl': '32px',
        'xxl': '48px',
        'xxxl': '64px',
      },
      borderRadius: {
        'sm': '4px',
        'md': '8px',
        'lg': '12px',
      },
      boxShadow: {
        'glow': '0 0 12px 0 rgba(20, 184, 166, 0.3)',
        'glow-lg': '0 0 20px 0 rgba(20, 184, 166, 0.4)',
      },
      animation: {
        'pulse-slow': 'pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'fade-in': 'fadeIn 0.3s ease-in-out',
        'slide-up': 'slideUp 0.3s ease-out',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { transform: 'translateY(10px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
      },
    },
  },
  plugins: [],
}