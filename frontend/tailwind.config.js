/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          50: '#fef3e2',
          100: '#fde7c5',
          200: '#fbce8b',
          300: '#f9b551',
          400: '#f79c17',
          500: '#e88605',
          600: '#c66d04',
          700: '#a45504',
          800: '#824303',
          900: '#603202',
        },
      },
    },
  },
  plugins: [],
}
