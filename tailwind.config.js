/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        uplus: {
          pink: '#E6007E',
          pinkLight: '#FCE4EC',
          pinkDark: '#C2006A', // Hover용
        },
        gray: {
          text: '#333333',
          medium: '#666666',
          bg: '#F4F4F4',
        },
        status: {
          success: '#00C853',
          error: '#D32F2F',
          pending: '#FF9800',
        }
      }
    }
  },
  plugins: [],
}
