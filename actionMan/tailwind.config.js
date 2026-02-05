/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        // Ваши кастомные цвета
        tomato: '#FF4B3E',
        hunter: '#3E5641',
        jet: '#282B28',
        naples: '#F9DC5C',
        mint: '#F4FFFD',
      },
    },
  },
  plugins: [],
};