/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        obsidian: '#080812',
        midnight: '#101329',
        violet: {
          electric: '#8B5CF6',
          deep: '#6D28D9',
        },
        cyan: {
          neon: '#22D3EE',
          deep: '#0891B2',
        },
        indigo: {
          core: '#4F46E5',
        },
        slate: {
          soft: '#F8FAFC',
          muted: '#94A3B8',
        },
      },
      fontFamily: {
        display: ['"Space Grotesk"', 'system-ui', 'sans-serif'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'monospace'],
      },
      boxShadow: {
        glow: '0 0 40px -12px rgba(139, 92, 246, 0.35)',
        'glow-cyan': '0 0 40px -12px rgba(34, 211, 238, 0.32)',
        glass: '0 24px 60px -24px rgba(0, 0, 0, 0.65)',
        'glass-light': '0 24px 60px -24px rgba(15, 23, 42, 0.14)',
      },
      backgroundImage: {
        'brand-gradient': 'linear-gradient(135deg, #8B5CF6 0%, #4F46E5 50%, #22D3EE 100%)',
      },
    },
  },
  plugins: [],
};
