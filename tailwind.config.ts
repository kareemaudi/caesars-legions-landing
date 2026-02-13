import type { Config } from 'tailwindcss'

export default {
  content: [
    './index.html',
    './src/**/*.{ts,tsx}'
  ],
  theme: {
    extend: {
      colors: {
        background: '#0F1B2D',
        foreground: '#ffffff',
        gold: {
          DEFAULT: '#D4A843',
          light: '#F5C542',
        },
        navy: {
          DEFAULT: '#1E3A5F',
          dark: '#0B1420',
          light: '#162238',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
    }
  },
  plugins: []
} satisfies Config
