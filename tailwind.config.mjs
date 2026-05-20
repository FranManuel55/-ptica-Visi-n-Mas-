/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}'],
  theme: {
    extend: {
      colors: {
        primary: '#FFFFFF',
        secondary: '#0F0F0F',
        accent: {
          DEFAULT: '#C9A876',
          hover: '#B89763',
          light: '#E8DCC8',
        },
        cream: '#FAF7F2',
        warm: {
          50: '#FDFCFA',
          100: '#F7F4EE',
          200: '#EDE7DC',
        },
        neutrals: {
          50: '#FAFAF9',
          100: '#F5F5F4',
          200: '#E7E5E4',
          300: '#D6D3D1',
          400: '#A8A29E',
          500: '#78716C',
          600: '#57534E',
          700: '#44403C',
          800: '#292524',
          900: '#1C1917',
        },
      },
      fontFamily: {
        display: ['Fraunces', 'Georgia', 'serif'],
        serif: ['Fraunces', 'Georgia', 'serif'],
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
      },
      fontSize: {
        'hero': ['clamp(2.75rem, 6vw, 5.5rem)', { lineHeight: '1', letterSpacing: '-0.035em' }],
        'display-1': ['clamp(2.25rem, 5vw, 4rem)', { lineHeight: '1.05', letterSpacing: '-0.03em' }],
        'display-2': ['clamp(2rem, 4vw, 3.25rem)', { lineHeight: '1.1', letterSpacing: '-0.025em' }],
        'display-3': ['clamp(1.5rem, 2.5vw, 2rem)', { lineHeight: '1.2', letterSpacing: '-0.02em' }],
        'body': ['1.0625rem', { lineHeight: '1.7' }],
      },
      maxWidth: {
        'container': '1320px',
      },
      animation: {
        'fade-in': 'fadeIn 0.8s cubic-bezier(0.16, 1, 0.3, 1) forwards',
        'slide-up': 'slideUp 0.9s cubic-bezier(0.19, 1, 0.22, 1) forwards',
        'slide-down': 'slideDown 0.9s cubic-bezier(0.19, 1, 0.22, 1) forwards',
        'slide-left': 'slideLeft 0.9s cubic-bezier(0.19, 1, 0.22, 1) forwards',
        'slide-right': 'slideRight 0.9s cubic-bezier(0.19, 1, 0.22, 1) forwards',
        'scale-in': 'scaleIn 0.7s cubic-bezier(0.19, 1, 0.22, 1) forwards',
        'float': 'float 6s ease-in-out infinite',
        'float-slow': 'floatSlow 12s ease-in-out infinite',
        'shimmer': 'shimmer 3s ease-in-out infinite',
        'marquee': 'marquee 40s linear infinite',
      },
      boxShadow: {
        'soft': '0 2px 16px rgba(15, 15, 15, 0.04)',
        'card': '0 4px 24px rgba(15, 15, 15, 0.06)',
        'card-hover': '0 16px 48px rgba(15, 15, 15, 0.12)',
        'premium': '0 24px 64px -12px rgba(15, 15, 15, 0.15)',
        'button': '0 8px 24px rgba(201, 168, 118, 0.25)',
      },
    },
  },
  plugins: [],
};
