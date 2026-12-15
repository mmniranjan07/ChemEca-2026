/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Poppins', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        display: ['"Space Grotesk"', 'Poppins', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
      colors: {
        canvas: '#1e1f22', // page background
        surface: '#2a2b30', // cards, footer, menus
        raised: '#34363c', // hover / raised surfaces
        line: 'rgba(255, 255, 255, 0.08)', // hairline borders
        ink: '#f4f4f5', // primary text
        muted: '#a1a1aa', // secondary text
        accent: {
          DEFAULT: '#5eead4', // teal-300
          strong: '#2dd4bf', // teal-400
        },
      },
      maxWidth: {
        page: '72rem',
      },
    },
  },
};
