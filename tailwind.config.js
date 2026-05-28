/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      spacing: {
        22: '5.5rem',
        30: '7.5rem',
      },
      colors: {
        brand: {
          navy: '#10375c',
          'navy-mid': '#1b4365',
          teal: '#028090',
          'teal-light': '#00a896',
          'teal-pale': '#4dd9c5',
        },
      },
      backgroundImage: {
        'gradient-hero':
          'linear-gradient(135deg, #10375c 0%, #1b4365 40%, #028090 80%, #00a896 100%)',
        'gradient-cta':
          'linear-gradient(135deg, #10375c 0%, #1b4365 50%, #028090 100%)',
        'gradient-footer':
          'linear-gradient(135deg, #10375c 0%, #1b4365 60%, #028090 100%)',
        'gradient-brand':
          'linear-gradient(135deg, #10375c 0%, #028090 100%)',
        'gradient-brand-hover':
          'linear-gradient(135deg, #028090 0%, #00a896 100%)',
        'gradient-text':
          'linear-gradient(90deg, #00a896, #4dd9c5)',
        'gradient-card-bar': 'linear-gradient(to right, #10375c, #00a896)',
      },
    },
  },
  plugins: [],
};
