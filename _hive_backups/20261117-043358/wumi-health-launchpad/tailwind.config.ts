import tailwindcssAnimate from 'tailwindcss-animate';

import type { Config } from "tailwindcss";

export default {
  darkMode: ["class"],
  content: ["./pages/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}", "./app/**/*.{ts,tsx}", "./src/**/*.{ts,tsx}"],
  prefix: "",
  theme: {
    container: {
      center: true,
      padding: "2rem",
      screens: {
        "2xl": "1400px",
      },
    },
    extend: {
      fontFamily: {
        sans: ['Satoshi', 'Inter', 'system-ui', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'Roboto', 'Helvetica Neue', 'Arial', 'sans-serif'],
        display: ['The Seasons', 'Satoshi', 'Georgia', 'serif'],
        nav: ['Satoshi', 'Inter', 'system-ui', 'sans-serif'],
      },
      fontSize: {
        'h1': ['var(--h1-size)', { lineHeight: '1.08', fontWeight: '400', letterSpacing: '-0.01em' }],
        'h2': ['var(--h2-size)', { lineHeight: '1.12', fontWeight: '400', letterSpacing: '-0.01em' }],
        'h3': ['var(--h3-size)', { lineHeight: '1.3', fontWeight: '600', letterSpacing: '-0.01em' }],
        'lead': ['var(--lead-size)', { lineHeight: '1.6', fontWeight: '400' }],
        'body': ['var(--body-size)', { lineHeight: '1.6', fontWeight: '400' }],
      },
      spacing: {
        'section': 'var(--space-section)',
      },
      maxWidth: {
        measure: '1152px',
      },
      colors: {
        border: "var(--border)",
        input: "var(--input)",
        ring: "var(--ring)",
        background: "var(--background)",
        foreground: "var(--foreground)",
        primary: {
          DEFAULT: "var(--primary)",
          foreground: "var(--primary-foreground)",
        },
        secondary: {
          DEFAULT: "var(--secondary)",
          foreground: "var(--secondary-foreground)",
        },
        accent: {
          DEFAULT: "var(--accent)",
          foreground: "var(--accent-foreground)",
        },
        muted: {
          DEFAULT: "var(--muted)",
          foreground: "var(--muted-foreground)",
        },
        card: {
          DEFAULT: "var(--card)",
          foreground: "var(--card-foreground)",
        },
        /* Terminal Mint brand ramp */
        mint: {
          700: "var(--color-brand-700)",
          500: "var(--color-brand-500)",
          300: "var(--color-brand-300)",
          core: "var(--color-brand-core)",
        },
        canvas: "var(--canvas)",
        band: "var(--band)",
        deep: "var(--deep)",
        surface: {
          DEFAULT: "var(--surface)",
          2: "var(--surface2)",
        },
        hairline: "var(--hairline)",
        /* Legacy aliases kept so existing class names resolve during the sweep.
           Values now come from the token layer, not the old teal/navy palette. */
        wumi: {
          primary: "var(--primary)",
          secondary: "var(--color-brand-700)",
          accent: "#ffb454",
        },
        neutral: {
          900: "var(--text)",
          700: "var(--neutral-700)",
          500: "var(--text-muted)",
          300: "var(--hairline)",
          100: "var(--surface2)",
        },
      },
      backgroundImage: {
        'gradient-hero': 'var(--grad)',
        'gradient-feature': 'var(--gradient-feature)',
        'gradient-flow': 'var(--grad-text)',
        'hero-grad': 'var(--hero-grad)',
      },
      boxShadow: {
        'wumi': 'var(--lift-sm)',
        'wumi-md': 'var(--lift-md)',
        'wumi-lg': 'var(--lift)',
        'glow': 'var(--glow)',
      },
      borderRadius: {
        card: 'var(--radius-card)',
        pill: 'var(--radius-pill)',
        lg: "var(--radius)",
        md: "calc(var(--radius) - 2px)",
        sm: "calc(var(--radius) - 4px)",
      },
      transitionDuration: {
        'fast': 'var(--motion-fast)',
        'medium': 'var(--motion-medium)',
        'slow': 'var(--motion-slow)',
      },
      transitionTimingFunction: {
        'wumi': 'var(--easing)',
      },
      keyframes: {
        "accordion-down": {
          from: {
            height: "0",
          },
          to: {
            height: "var(--radix-accordion-content-height)",
          },
        },
        "accordion-up": {
          from: {
            height: "var(--radix-accordion-content-height)",
          },
          to: {
            height: "0",
          },
        },
      },
      animation: {
        "accordion-down": "accordion-down 0.2s ease-out",
        "accordion-up": "accordion-up 0.2s ease-out",
      },
    },
  },
  plugins: [tailwindcssAnimate],
} satisfies Config;
