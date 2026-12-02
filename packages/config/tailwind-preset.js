/** @type {import('tailwindcss').Config} */
// Hex literals so Tailwind can resolve /alpha utilities (bg-x/50 etc.).
// Keep in sync with tokens.css.
module.exports = {
  theme: {
    extend: {
      colors: {
        green: {
          900: '#17161a',
          800: '#201f25',
          700: '#6d3bdb',
          600: '#6d3bdb',
          500: '#7b52e0',
          100: '#efeafb',
          50: '#f7f5fd',
        },
        saffron: {
          500: '#6d3bdb',
          300: '#b79bff',
          100: '#efeafb',
        },
        cream: {
          50: '#f4f2fb',
          100: '#ece9f6',
        },
        ink: {
          900: '#17161a',
          800: '#25242b',
          700: '#35343d',
          600: '#6b6a75',
        },
        border: '#eceaf3',
        track: '#ece9f4',
        rust: {
          700: '#4b4a55',
        },
      },
      fontFamily: {
        heading: ['var(--font-baloo)', 'Inter', 'var(--font-mukta)', 'Mukta', 'sans-serif'],
        body: ['var(--font-mukta)', 'Mukta', 'sans-serif'],
      },
      borderRadius: {
        xl: '1.5rem',
        lg: '1rem',
        md: '0.625rem',
        pill: '9999px',
      },
      boxShadow: {
        soft: '0 20px 45px rgba(23, 22, 26, 0.1)',
        card: '0 10px 30px rgba(23, 22, 26, 0.06)',
      },
      lineHeight: {
        deavanagari: '1.65',
      },
    },
  },
  plugins: [],
};
