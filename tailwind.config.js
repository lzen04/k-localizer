/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'kvibe-green': '#4E724C',
        'kvibe-green-dark': '#3d5a3b',
        'kvibe-pink': '#E5C8CD',
        'kvibe-pink-light': '#FAF7F7',
      },
      fontFamily: {
        'pretendard': ['Pretendard', '-apple-system', 'BlinkMacSystemFont', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
