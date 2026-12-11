/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        ink: {
          DEFAULT: '#05060A',
          900: '#080A12',
          800: '#0C0F1A',
          700: '#121624',
        },
        // Accent palette: values are set per theme in src/index.css (--acc, --acc-2, --acc-3)
        acc: {
          DEFAULT: 'rgb(var(--acc) / <alpha-value>)',
          2: 'rgb(var(--acc-2) / <alpha-value>)',
          3: 'rgb(var(--acc-3) / <alpha-value>)',
        },
        primary: {
          DEFAULT: '#3B82F6',
          dark: '#2563EB',
          light: '#60A5FA',
        },
      },
      fontFamily: {
        sans: ['Geist', 'system-ui', '-apple-system', 'sans-serif'],
        heading: ['Geist', 'system-ui', '-apple-system', 'sans-serif'],
        serif: ['"Instrument Serif"', 'Georgia', 'serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'monospace'],
      },
      keyframes: {
        marquee: {
          from: { transform: 'translateX(0)' },
          to: { transform: 'translateX(-50%)' },
        },
        aurora: {
          '0%, 100%': { transform: 'translate3d(0,0,0) scale(1)' },
          '50%': { transform: 'translate3d(4%, -6%, 0) scale(1.08)' },
        },
        blink: {
          '0%, 49%': { opacity: '1' },
          '50%, 100%': { opacity: '0' },
        },
        shimmer: {
          from: { backgroundPosition: '200% 0' },
          to: { backgroundPosition: '-200% 0' },
        },
        beam: {
          from: { transform: 'translateX(-100%)' },
          to: { transform: 'translateX(840%)' },
        },
        pulseRing: {
          '0%': { transform: 'scale(0.8)', opacity: '0.7' },
          '100%': { transform: 'scale(2.2)', opacity: '0' },
        },
      },
      animation: {
        marquee: 'marquee 40s linear infinite',
        aurora: 'aurora 18s ease-in-out infinite',
        blink: 'blink 1s step-end infinite',
        shimmer: 'shimmer 6s linear infinite',
        pulseRing: 'pulseRing 2s cubic-bezier(0.2, 0.6, 0.4, 1) infinite',
        beam: 'beam 3.2s cubic-bezier(0.45, 0, 0.55, 1) infinite',
      },
    },
  },
  plugins: [],
};
