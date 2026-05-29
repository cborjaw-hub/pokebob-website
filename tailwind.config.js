/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        ink: '#12151f',
        night: '#1f2433',
        flame: '#ef4444',
        bolt: '#facc15',
        aqua: '#22c7d7',
        leaf: '#22c55e',
        card: '#f8fafc',
      },
      boxShadow: {
        glow: '0 18px 80px rgba(34, 199, 215, 0.22)',
        card: '0 14px 36px rgba(18, 21, 31, 0.12)',
      },
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
