/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'sax-gold': '#DAA520',
        'sax-brass': '#B5A642',
        'note-active': '#FFD700',
        'primary-blue': '#3B82F6',
        'success-green': '#10B981',
      },
      fontFamily: {
        'display': ['Poppins', 'sans-serif'],
        'body': ['Inter', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
