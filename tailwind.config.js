const withOpacity =
  (varName) =>
  ({ opacityValue }) => {
    if (opacityValue === undefined) {
      return `var(${varName})`;
    }
    const num = Number(opacityValue);
    if (Number.isFinite(num)) {
      const pct = Math.round(num * 1000) / 10;
      return `color-mix(in srgb, var(${varName}) ${pct}%, transparent)`;
    }
    return `color-mix(in srgb, var(${varName}) calc(${opacityValue} * 100%), transparent)`;
  };

/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      opacity: {
        12: '0.12',
      },
      colors: {
        ios: {
          bg: withOpacity('--ios-bg'),
          card: withOpacity('--ios-card'),
          secondary: withOpacity('--ios-secondary'),
          tertiary: withOpacity('--ios-tertiary'),
          ink: withOpacity('--ios-ink'),
          muted: withOpacity('--ios-muted'),
          sep: withOpacity('--ios-sep'),
          blue: withOpacity('--ios-blue'),
          green: withOpacity('--ios-green'),
          red: withOpacity('--ios-red'),
          orange: withOpacity('--ios-orange'),
          indigo: withOpacity('--ios-indigo'),
          pink: withOpacity('--ios-pink'),
          teal: withOpacity('--ios-teal'),
          nav: withOpacity('--ios-nav'),
          studio: withOpacity('--ios-studio'),
        },
      },
      borderRadius: {
        ios: '20px',
        sheet: '28px',
      },
      fontFamily: {
        sans: [
          '-apple-system',
          'BlinkMacSystemFont',
          '"SF Pro Display"',
          '"SF Pro Text"',
          '"PingFang SC"',
          '"Inter"',
          'system-ui',
          'sans-serif',
        ],
      },
      boxShadow: {
        ios: '0 4px 20px rgba(0, 0, 0, 0.035)',
        'ios-dock': '0 -1px 0 rgba(60, 60, 67, 0.1)',
        'ios-phone':
          '0 32px 80px -16px rgba(0, 0, 0, 0.28), 0 0 0 1px rgba(255, 255, 255, 0.12)',
      },
    },
  },
  plugins: [],
};
