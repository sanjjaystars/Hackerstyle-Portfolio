/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './utils/**/*.{js,ts,jsx,tsx,mdx}'
  ],
  theme: {
    extend: {
      colors: {
        hacker: {
          bg: '#000000',
          neon: '#00ff9c',
          dim: '#0e3b2a'
        }
      },
      fontFamily: {
        mono: ['"JetBrains Mono"', '"Fira Code"', 'monospace']
      },
      boxShadow: {
        neon: '0 0 10px rgba(0, 255, 156, 0.45), 0 0 22px rgba(0, 255, 156, 0.22)'
      }
    }
  },
  plugins: []
};
