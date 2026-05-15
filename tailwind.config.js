/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        'videira-purple': '#4B1662',
        'videira-dark': '#2d0e3f',
        'videira-light': '#7a3d96',
      },
      fontFamily: {
        'urbanist': ['Urbanist', 'sans-serif'],
        'poppins': ['Poppins', 'sans-serif'],
      },
      backdropBlur: {
        'xs': '2px',
      },
      backgroundImage: {
        'gradient-videira': 'linear-gradient(135deg, #4B1662 0%, #2d0e3f 100%)',
      },
    },
  },
  plugins: [],
};
