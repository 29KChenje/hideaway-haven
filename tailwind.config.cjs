module.exports = {
  content: ["./src/**/*.{js,ts,jsx,tsx}", "./app/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        hideaway: '#2C2C2C',
        haven: '#D4AF37',
        warmwhite: '#F8F6F2',
        beige: '#EAE2D6',
        forest: '#355E3B'
      },
      fontFamily: {
        serif: ['Merriweather', 'serif'],
        sans: ['Inter', 'sans-serif']
      }
    }
  },
  plugins: []
};
