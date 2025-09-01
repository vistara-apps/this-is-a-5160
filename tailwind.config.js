/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Base colors
        bg: 'hsl(220, 20%, 10%)',
        surface: 'hsl(220, 20%, 15%)',
        'surface-light': 'hsl(220, 20%, 20%)',
        'surface-lighter': 'hsl(220, 20%, 25%)',
        
        // Primary colors
        primary: 'hsl(220, 80%, 50%)',
        'primary-light': 'hsl(220, 80%, 60%)',
        'primary-dark': 'hsl(220, 80%, 40%)',
        
        // Accent colors
        accent: 'hsl(30, 90%, 55%)',
        'accent-light': 'hsl(30, 90%, 65%)',
        'accent-dark': 'hsl(30, 90%, 45%)',
        
        // Semantic colors
        success: 'hsl(142, 70%, 45%)',
        warning: 'hsl(38, 92%, 50%)',
        error: 'hsl(354, 70%, 54%)',
        info: 'hsl(200, 70%, 50%)',
        
        // Text colors
        'text-primary': 'hsl(0, 0%, 100%)',
        'text-secondary': 'hsl(220, 10%, 70%)',
        'text-tertiary': 'hsl(220, 10%, 50%)',
        'text-disabled': 'hsl(220, 10%, 40%)',
      },
      borderRadius: {
        'xs': '2px',
        'sm': '4px',
        'md': '8px',
        'lg': '12px',
        'xl': '16px',
        '2xl': '24px',
        'full': '9999px',
      },
      spacing: {
        // Base spacing scale
        'xs': '4px',
        'sm': '8px',
        'md': '16px',
        'lg': '24px',
        'xl': '32px',
        '2xl': '48px',
        '3xl': '64px',
        
        // Component-specific spacing
        'card-padding': '24px',
        'section-spacing': '32px',
        'container-padding': '24px',
      },
      boxShadow: {
        'card': '0 4px 14px hsla(220, 50%, 20%, 0.2)',
        'card-hover': '0 6px 20px hsla(220, 50%, 20%, 0.3)',
        'dropdown': '0 2px 10px hsla(220, 50%, 10%, 0.3)',
        'button': '0 2px 5px hsla(220, 50%, 20%, 0.2)',
      },
      fontSize: {
        'xs': ['0.75rem', { lineHeight: '1rem' }],
        'sm': ['0.875rem', { lineHeight: '1.25rem' }],
        'base': ['1rem', { lineHeight: '1.5rem' }],
        'lg': ['1.125rem', { lineHeight: '1.75rem' }],
        'xl': ['1.25rem', { lineHeight: '1.75rem' }],
        '2xl': ['1.5rem', { lineHeight: '2rem' }],
        '3xl': ['1.875rem', { lineHeight: '2.25rem' }],
        '4xl': ['2.25rem', { lineHeight: '2.5rem' }],
      },
      animation: {
        'fade-in': 'fadeIn 200ms ease-out',
        'slide-in': 'slideIn 300ms ease-out',
        'slide-up': 'slideUp 300ms ease-out',
        'slide-down': 'slideDown 300ms ease-out',
        'pulse-subtle': 'pulseSubtle 2s infinite',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideIn: {
          '0%': { transform: 'translateY(10px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
        slideUp: {
          '0%': { transform: 'translateY(20px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
        slideDown: {
          '0%': { transform: 'translateY(-20px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
        pulseSubtle: {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '0.7' },
        },
      },
      transitionProperty: {
        'height': 'height',
        'spacing': 'margin, padding',
      },
      transitionTimingFunction: {
        'bounce-subtle': 'cubic-bezier(0.4, 0.0, 0.2, 1)',
      },
      transitionDuration: {
        '250': '250ms',
        '350': '350ms',
      },
    },
  },
  plugins: [],
}
