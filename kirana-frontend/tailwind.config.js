/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          50: '#eef7f6',
          100: '#d4ece9',
          200: '#aad8d3',
          300: '#76bdb6',
          400: '#499f98',
          500: '#2e837e',
          600: '#236966',
          700: '#1f5553',
          800: '#1d4544',
          900: '#1c3a3a',
        },
        accent: {
          50: '#fff8ec',
          100: '#ffedd0',
          200: '#fed79f',
          300: '#fdb964',
          400: '#fa942c',
          500: '#f57c0f',
          600: '#d95f08',
          700: '#b44509',
        },
      },
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', 'system-ui', '-apple-system', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
