import type { Config } from "tailwindcss";

export default {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        forest: {
          900: '#0d1f0d', 800: '#142814', 700: '#1a3a1a', 600: '#234423', 500: '#2d5a2d'
        },
        moss: { DEFAULT: '#4a7c59', light: '#6b9b7a', glow: 'rgba(74, 124, 89, 0.3)' },
        sage: { 50: '#f0f7f2', 100: '#e2efe8', 200: '#c5ddd7', 300: '#a8c5aa' },
        earth: { terracotta: '#c17f59', warm: '#8b6914', sand: '#c4b99a', cream: '#f5f0e8' },
        glass: { frosted: 'rgba(250, 248, 245, 0.65)' }
      },
      fontFamily: {
        display: ['var(--font-playfair)', 'serif'],
        sans: ['var(--font-dm-sans)', 'sans-serif'],
        accent: ['var(--font-cormorant)', 'serif'],
      }
    },
  },
  plugins: [],
} satisfies Config;
