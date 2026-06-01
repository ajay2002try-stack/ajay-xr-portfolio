export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        brand: '#f261ff',
        accent: '#7af5ff',
        surface: 'rgba(255,255,255,0.08)',
        surfaceAlt: 'rgba(255,255,255,0.06)',
      },
      boxShadow: {
        glow: '0 30px 120px rgba(122, 245, 255, 0.12)',
      },
      fontFamily: {
        sans: ['Poppins', 'sans-serif'],
      },
      backgroundImage: {
        'hero-glow': 'radial-gradient(circle at top, rgba(255,255,255,0.14), transparent 26%)',
      },
    },
  },
  plugins: [],
};
