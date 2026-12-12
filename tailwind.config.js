module.exports = {
  darkMode: 'class',
  content: ['./app/**/*.{js,jsx}', './components/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: { bg: 'var(--bg)', fg: 'var(--fg)', muted: 'var(--muted)', rule: 'var(--rule)', soft: 'var(--soft)', breaking: '#B22222', saffron: '#FF9933', india: '#138808' },
      fontFamily: { serif: ['var(--font-playfair)', 'Georgia', 'serif'], sans: ['var(--font-inter)', 'system-ui', 'sans-serif'] },
    },
  },
  plugins: [],
};
