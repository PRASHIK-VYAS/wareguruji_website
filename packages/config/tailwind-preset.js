/** @type {import('tailwindcss').Config} */
// Hex literals so Tailwind can resolve /alpha utilities (bg-x/50 etc.).
// Keep in sync with tokens.css.
module.exports = {
  theme: {
    extend: {
      colors: {
        green: {
          900: '#1f5233',
          800: '#1f5233',
          700: '#24603a',
          600: '#24603a',
          500: '#2a7a48',
          100: '#e8f2eb',
          50: '#f3f8f4',
        },
        saffron: {
          500: '#e08a1d',
          300: '#f0b45a',
          100: '#fde9cc',
        },
        cream: {
          50: '#f7f5ee',
          100: '#efece3',
        },
        ink: {
          900: '#1f5233',
          800: '#244a32',
          700: '#3d5c45',
          600: '#5c7263',
        },
        border: '#e5e2d8',
        track: '#ebe8de',
        rust: {
          700: '#8a5a2b',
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
        soft: '0 20px 45px rgba(31, 82, 51, 0.12)',
        card: '0 10px 30px rgba(31, 82, 51, 0.08)',
      },
      lineHeight: {
        deavanagari: '1.65',
      },
    },
  },
  plugins: [],
};
