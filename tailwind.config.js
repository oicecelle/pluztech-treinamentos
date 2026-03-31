/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html','./src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        pluz: { black:'#0F0F0F', brown:'#8B6F47', 'brown-light':'#C4A882', cream:'#FAF7F2', 'cream-dark':'#F0EBE3' }
      },
      fontFamily: { sans: ['DM Sans','sans-serif'] }
    }
  },
  plugins: []
}
