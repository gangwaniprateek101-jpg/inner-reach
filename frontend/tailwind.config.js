/** @type {import('tailwindcss').Config} */
export default {
  darkMode: ['class'],
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        cinzel: ['Cinzel', 'serif'],
        cormorant: ['Cormorant Garamond', 'Georgia', 'serif'],
        garamond: ['EB Garamond', 'Cormorant Garamond', 'Georgia', 'serif'],
        playfair: ['Playfair Display', 'Georgia', 'serif'],
        serif: ['EB Garamond', 'Cormorant Garamond', 'Georgia', 'serif'],
      },
      colors: {
        background: 'oklch(var(--background) / <alpha-value>)',
        foreground: 'oklch(var(--foreground) / <alpha-value>)',
        card: {
          DEFAULT: 'hsl(var(--card))',
          foreground: 'hsl(var(--card-foreground))',
        },
        popover: {
          DEFAULT: 'hsl(var(--popover))',
          foreground: 'hsl(var(--popover-foreground))',
        },
        primary: {
          DEFAULT: 'hsl(var(--primary))',
          foreground: 'hsl(var(--primary-foreground))',
        },
        secondary: {
          DEFAULT: 'hsl(var(--secondary))',
          foreground: 'hsl(var(--secondary-foreground))',
        },
        muted: {
          DEFAULT: 'hsl(var(--muted))',
          foreground: 'hsl(var(--muted-foreground))',
        },
        accent: {
          DEFAULT: 'hsl(var(--accent))',
          foreground: 'hsl(var(--accent-foreground))',
        },
        destructive: {
          DEFAULT: 'hsl(var(--destructive))',
          foreground: 'hsl(var(--destructive-foreground))',
        },
        border: 'hsl(var(--border))',
        input: 'hsl(var(--input))',
        ring: 'hsl(var(--ring))',
        // Black, White & Golden palette
        gold: {
          DEFAULT: 'oklch(0.72 0.12 75)',
          bright: 'oklch(0.82 0.14 78)',
          dim: 'oklch(0.55 0.09 72)',
          muted: 'oklch(0.40 0.06 70)',
          glow: 'oklch(0.72 0.12 75 / 0.3)',
        },
        onyx: {
          DEFAULT: 'oklch(0.08 0.005 60)',
          deep: 'oklch(0.06 0.003 60)',
          card: 'oklch(0.10 0.005 60)',
          surface: 'oklch(0.13 0.007 60)',
          border: 'oklch(0.20 0.02 70)',
        },
        ivory: {
          DEFAULT: 'oklch(0.93 0.01 80)',
          bright: 'oklch(0.98 0.002 80)',
          dim: 'oklch(0.75 0.01 80)',
          muted: 'oklch(0.60 0.02 75)',
        },
      },
      borderRadius: {
        lg: 'var(--radius)',
        md: 'calc(var(--radius) - 2px)',
        sm: 'calc(var(--radius) - 4px)',
        none: '0',
        full: '9999px',
      },
      boxShadow: {
        'gold-sm': '0 0 10px oklch(0.72 0.12 75 / 0.25)',
        'gold-md': '0 0 20px oklch(0.72 0.12 75 / 0.35)',
        'gold-lg': '0 0 40px oklch(0.72 0.12 75 / 0.45)',
        'gold-xl': '0 0 60px oklch(0.72 0.12 75 / 0.5)',
        'lotus': '0 0 30px oklch(0.72 0.12 75 / 0.4), 0 0 80px oklch(0.72 0.12 75 / 0.2)',
        'card-dark': '0 4px 24px oklch(0.04 0.002 60 / 0.8)',
      },
      keyframes: {
        'lotus-bloom': {
          '0%': { filter: 'drop-shadow(0 0 15px oklch(0.72 0.12 75 / 0.3))' },
          '100%': { filter: 'drop-shadow(0 0 40px oklch(0.72 0.12 75 / 0.7)) drop-shadow(0 0 80px oklch(0.72 0.12 75 / 0.3))' },
        },
        'pulse-gold': {
          '0%, 100%': { boxShadow: '0 0 10px oklch(0.72 0.12 75 / 0.2)' },
          '50%': { boxShadow: '0 0 30px oklch(0.72 0.12 75 / 0.5), 0 0 60px oklch(0.72 0.12 75 / 0.2)' },
        },
        'fade-up': {
          '0%': { opacity: '0', transform: 'translateY(16px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        'shimmer-gold': {
          '0%': { backgroundPosition: '-200% center' },
          '100%': { backgroundPosition: '200% center' },
        },
      },
      animation: {
        'lotus-bloom': 'lotus-bloom 3s ease-in-out infinite alternate',
        'pulse-gold': 'pulse-gold 2.5s ease-in-out infinite',
        'fade-up': 'fade-up 0.8s ease-out forwards',
        'shimmer-gold': 'shimmer-gold 3s linear infinite',
      },
    },
  },
  plugins: [
    require('tailwindcss-animate'),
    require('@tailwindcss/typography'),
    require('@tailwindcss/container-queries'),
  ],
};
