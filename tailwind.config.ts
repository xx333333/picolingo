import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      fontFamily: {
        playfair: ['"Playfair Display"', 'Georgia', 'serif'],
        inter: ['Inter', 'system-ui', 'sans-serif'],
      },
      colors: {
        cream: '#FEFCE8',
        charcoal: '#1C1C1E',
        sage: '#87A878',
        terracotta: '#C1785E',
      },
      keyframes: {
        'fade-scale-in': {
          '0%': { opacity: '0', transform: 'scale(0.92)' },
          '100%': { opacity: '1', transform: 'scale(1)' },
        },
        develop: {
          '0%': { opacity: '0', filter: 'brightness(2) blur(4px)' },
          '60%': { opacity: '0.8', filter: 'brightness(1.2) blur(1px)' },
          '100%': { opacity: '1', filter: 'brightness(1) blur(0px)' },
        },
      },
      animation: {
        'fade-scale-in': 'fade-scale-in 0.5s cubic-bezier(0.34, 1.56, 0.64, 1) forwards',
        develop: 'develop 0.8s ease-out forwards',
      },
    },
  },
  plugins: [],
}
export default config
