/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        bg: 'hsl(220, 12%, 96%)',
        accent: 'hsl(30, 90%, 60%)',
        primary: 'hsl(220, 60%, 50%)',
        surface: 'hsl(0, 0%, 100%)',
        dark: 'hsl(220, 25%, 15%)',
        'dark-surface': 'hsl(220, 20%, 20%)',
        'dark-accent': 'hsl(30, 85%, 55%)',
      },
      borderRadius: {
        'lg': '16px',
        'md': '10px',
        'sm': '6px',
      },
      spacing: {
        'sm': '8px',
        'md': '12px',
        'lg': '20px',
      },
      boxShadow: {
        'card': '0 4px 10px hsla(0, 0%, 0%, 0.08)',
        'card-dark': '0 4px 20px hsla(0, 0%, 0%, 0.25)',
      },
      animation: {
        'fade-in': 'fadeIn 0.25s cubic-bezier(0.22,1,0.36,1)',
        'slide-up': 'slideUp 0.25s cubic-bezier(0.22,1,0.36,1)',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { opacity: '0', transform: 'translateY(10px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
      },
    },
  },
  plugins: [],
}