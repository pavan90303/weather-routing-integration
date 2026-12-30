/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          navy: '#0f172a',
          'navy-light': '#1e293b',
          blue: '#1d4ed8',
          'blue-hover': '#1e40af',
          sky: '#0284c7',
          cyan: '#06b6d4',
          bg: '#f8fafc',
          card: '#ffffff',
          border: '#e2e8f0',
          text: '#0f172a',
          muted: '#64748b',
        },
        risk: {
          low: {
            bg: '#f0fdf4',
            border: '#bbf7d0',
            text: '#15803d',
            solid: '#16a34a',
          },
          medium: {
            bg: '#fffbeb',
            border: '#fde68a',
            text: '#b45309',
            solid: '#d97706',
          },
          high: {
            bg: '#fef2f2',
            border: '#fecaca',
            text: '#b91c1c',
            solid: '#dc2626',
          },
          critical: {
            bg: '#fff1f2',
            border: '#fecdd3',
            text: '#9f1239',
            solid: '#881337',
          },
        },
      },
      fontFamily: {
        sans: ['Inter', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'Roboto', 'sans-serif'],
      },
      boxShadow: {
        card: '0 1px 3px 0 rgba(15, 23, 42, 0.04), 0 1px 2px -1px rgba(15, 23, 42, 0.04)',
        'card-hover': '0 10px 15px -3px rgba(15, 23, 42, 0.08), 0 4px 6px -4px rgba(15, 23, 42, 0.04)',
        glow: '0 0 20px -5px rgba(29, 78, 216, 0.15)',
      },
    },
  },
  plugins: [],
}
