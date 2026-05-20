/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        ink: '#071019',
        mist: '#d9ecf4',
        tide: '#63d1d8',
        foam: '#f5efe1',
        signal: '#ff8b5d'
      },
      boxShadow: {
        glow: '0 0 0 1px rgba(99, 209, 216, 0.15), 0 28px 80px rgba(2, 10, 18, 0.45)'
      },
      backgroundImage: {
        grid:
          'linear-gradient(rgba(99,209,216,0.08) 1px, transparent 1px), linear-gradient(90deg, rgba(99,209,216,0.08) 1px, transparent 1px)'
      }
    }
  },
  plugins: []
};
