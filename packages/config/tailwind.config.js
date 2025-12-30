import { withUt } from 'tailwindcss/plugin';

module.exports = {
  content: ['./apps/**/*.{ts,tsx}', './libs/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        primary: 'var(--primary, #FF385C)',
        secondary: 'var(--secondary, #008489)',
      }, // Tokens
      spacing: { sm: 'var(--spacing-sm, 8px)' },
      animation: { fadeIn: 'fadeIn 0.5s ease-in' },
    },
  },
  plugins: [require('tailwindcss-animate'), withUt()],
};
