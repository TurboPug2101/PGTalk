/** @type {import('tailwindcss').Config} */
module.exports = {
    darkMode: 'class',
    content: [
      './src/**/*.{js,jsx,ts,tsx}',
    ],
    theme: {
      extend: {
        colors: {
          primary: {
            DEFAULT: 'var(--color-primary)', // teal-700
            foreground: 'var(--color-primary-foreground)' // white
          },
          secondary: {
            DEFAULT: 'var(--color-secondary)', // cyan-600
            foreground: 'var(--color-secondary-foreground)' // white
          },
          accent: {
            DEFAULT: 'var(--color-accent)', // amber-500
            foreground: 'var(--color-accent-foreground)' // gray-800
          },
          background: 'var(--color-background)', // warm-white
          foreground: 'var(--color-foreground)', // gray-800
          surface: {
            DEFAULT: 'var(--color-surface)', // slate-50
            foreground: 'var(--color-surface-foreground)' // gray-700
          },
          card: {
            DEFAULT: 'var(--color-card)', // white
            foreground: 'var(--color-card-foreground)' // gray-800
          },
          popover: {
            DEFAULT: 'var(--color-popover)', // white
            foreground: 'var(--color-popover-foreground)' // gray-800
          },
          muted: {
            DEFAULT: 'var(--color-muted)', // gray-100
            foreground: 'var(--color-muted-foreground)' // gray-500
          },
          border: 'var(--color-border)', // primary/15
          input: 'var(--color-input)', // gray-200
          ring: 'var(--color-ring)', // teal-700
          success: {
            DEFAULT: 'var(--color-success)', // emerald-600
            foreground: 'var(--color-success-foreground)' // white
          },
          warning: {
            DEFAULT: 'var(--color-warning)', // amber-600
            foreground: 'var(--color-warning-foreground)' // white
          },
          error: {
            DEFAULT: 'var(--color-error)', // red-600
            foreground: 'var(--color-error-foreground)' // white
          },
          destructive: {
            DEFAULT: 'var(--color-destructive)', // red-600
            foreground: 'var(--color-destructive-foreground)' // white
          }
        },
        fontFamily: {
          heading: ['var(--font-heading)', 'sans-serif'],
          body: ['var(--font-body)', 'sans-serif'],
          caption: ['var(--font-caption)', 'sans-serif'],
          data: ['var(--font-data)', 'monospace']
        },
        borderRadius: {
          sm: 'var(--radius-sm)',
          md: 'var(--radius-md)',
          lg: 'var(--radius-lg)',
          xl: 'var(--radius-xl)'
        },
        boxShadow: {
          sm: 'var(--shadow-sm)',
          md: 'var(--shadow-md)',
          lg: 'var(--shadow-lg)',
          xl: 'var(--shadow-xl)'
        },
        spacing: {
          '18': '4.5rem',
          '88': '22rem'
        },
        maxWidth: {
          '70ch': '70ch'
        },
        ringWidth: {
          '3': '3px'
        },
        ringOffsetWidth: {
          '3': '3px'
        },
        transitionTimingFunction: {
          'smooth': 'cubic-bezier(0.4, 0, 0.2, 1)',
          'spring': 'cubic-bezier(0.34, 1.56, 0.64, 1)'
        },
        transitionDuration: {
          '250': '250ms'
        },
        animation: {
          'pulse-subtle': 'pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite'
        }
      }
    },
    plugins: [
      require('@tailwindcss/typography'),
      require('@tailwindcss/forms'),
      require('tailwindcss-animate')
    ]
  }