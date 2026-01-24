/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
<<<<<<< Updated upstream
    extend: {},
=======
    extend: {
      colors: {
        // LG U+ 컬러 시스템
        'uplus-pink': {
          DEFAULT: '#E6007E',
          light: '#FCE4EC',
          dark: '#C10069',
        },
        // 그레이 스케일
        'dark-gray': '#333333',
        'medium-gray': '#666666',
        'light-gray': '#F4F4F4',
        // 상태 컬러
        'success': '#00C853',
        'error': '#D32F2F',
        'warning': '#FF9800',
      },
      keyframes: {
        'slide-in-right': {
          '0%': { transform: 'translateX(100%)', opacity: '0' },
          '100%': { transform: 'translateX(0)', opacity: '1' },
        },
      },
      animation: {
        'slide-in-right': 'slide-in-right 0.3s ease-out',
      },
    },
>>>>>>> Stashed changes
  },
  plugins: [],
}
