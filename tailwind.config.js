import { fontFamily } from 'tailwindcss/defaultTheme';

/** @type {import('tailwindcss').Config} */
export default {
  darkMode: ["class"],
  content: [
    './src/**/*.{js,jsx,ts,tsx}',
    './index.html',
  ],
  theme: {
    container: {
      center: true,
      padding: "2rem",
      screens: {
        "2xl": "1400px",
      },
    },
    extend: {
      colors: {
        // Style Guide Colors
        white: '#FFFFFF',
        dark: '#302926', // Primary Font Color
        blue: '#5F8A9F', // Secondary Font/Accent Color, Primary Button BG
        red: '#9E3D30',  // Accent Font Color, Hover Color
        'light-tan': '#F0ECE0', // Background/Highlight/Text Color, Light Font Color

        // Shadcn UI Base (using style guide colors where applicable)
        border: "hsl(var(--border))", // We'll define --border in globals.css
        input: "hsl(var(--input))", // We'll define --input in globals.css
        ring: "hsl(var(--ring))", // We'll define --ring in globals.css
        background: "hsl(var(--background))", // Use 'white' or 'light-tan' via CSS variable
        foreground: "hsl(var(--foreground))", // Use 'dark' via CSS variable
        primary: {
          DEFAULT: "hsl(var(--primary))", // Use 'blue' via CSS variable
          foreground: "hsl(var(--primary-foreground))", // Use 'light-tan' via CSS variable
        },
        secondary: {
          DEFAULT: "hsl(var(--secondary))", // Use 'light-tan' via CSS variable
          foreground: "hsl(var(--secondary-foreground))", // Use 'blue' via CSS variable
        },
        destructive: {
          DEFAULT: "hsl(var(--destructive))", // Use 'red' via CSS variable
          foreground: "hsl(var(--destructive-foreground))", // Use 'light-tan' via CSS variable
        },
        muted: {
          DEFAULT: "hsl(var(--muted))", // Adjusted for contrast if needed
          foreground: "hsl(var(--muted-foreground))", // Adjusted for contrast if needed
        },
        accent: {
          DEFAULT: "hsl(var(--accent))", // Use 'blue' or 'red' via CSS variable
          foreground: "hsl(var(--accent-foreground))", // Use 'dark' or 'light-tan' via CSS variable
        },
        popover: {
          DEFAULT: "hsl(var(--popover))", // Use 'white' via CSS variable
          foreground: "hsl(var(--popover-foreground))", // Use 'dark' via CSS variable
        },
        card: {
          DEFAULT: "hsl(var(--card))", // Use 'white' or 'light-tan' via CSS variable
          foreground: "hsl(var(--card-foreground))", // Use 'dark' via CSS variable
        },
        // Remove old custom colors if not used elsewhere
        // 'encinitan-dark': '#5A7D89',
        // 'encinitan-red': '#963d33',
        // 'encinitan-blue': '#678e9e',
        // 'encinitan-light': '#f5f5f5',
        // 'encinitan-text': '#31322b',
        // 'encinitan-rust': '#963d33',
        // 'encinitan-sand': '#e8e0d5',
        // 'encinitan-sand-light': '#f6f3ef',
        // 'encinitan-tan': '#d2c6b5',
      },
      borderColor: {
        DEFAULT: "hsl(var(--border))",
      },
      fontFamily: {
        // Define primary and fallback fonts
        sans: ['"Maison Neue Book"', 'Arial', 'Helvetica', 'sans-serif'], // Body font
        heading: ['"Maison Neue Extended Demi"', 'Arial', 'Helvetica', 'sans-serif'], // Heading/Button font
        // Keep old ones commented out in case they were used specifically
        // 'maison-neue': ['Maison Neue', ...fontFamily.sans],
        // 'maison-extended': ['Maison Extended', ...fontFamily.sans],
      },
      fontSize: {
        // Desktop sizes
        'hxl': ['58px', { lineHeight: '68px', letterSpacing: '0%', fontWeight: '600' }], // Demi weight approx 600
        'h1': ['48px', { lineHeight: '48px', letterSpacing: '0%', fontWeight: '600' }],
        'h2': ['32px', { lineHeight: '32px', letterSpacing: '0%', fontWeight: '600' }],
        'h3': ['26px', { lineHeight: '26px', letterSpacing: '-0.02em', fontWeight: '600' }], // -2% letter spacing
        'body-lg': ['18px', { lineHeight: '24px', letterSpacing: '0%', fontWeight: '400' }], // Book weight approx 400
        'body': ['16px', { lineHeight: '24px', letterSpacing: '0%', fontWeight: '400' }],
        'button-text': ['14px', { lineHeight: '14px', letterSpacing: '0.1em', fontWeight: '600' }], // 10% letter spacing
        'fine-print': ['14px', { lineHeight: '17px', letterSpacing: '0%', fontWeight: '400' }],
        'footer-link': ['12px', { lineHeight: '12px', letterSpacing: '0.1em', fontWeight: '600' }], // 10% letter spacing
        'footer-legal': ['10px', { lineHeight: '11px', letterSpacing: '0%', fontWeight: '400' }],
        // Mobile sizes (use sm: prefix in components)
        'h1-mobile': ['30px', { lineHeight: '35px', letterSpacing: '0%', fontWeight: '600' }],
        'h2-mobile': ['24px', { lineHeight: '30px', letterSpacing: '0%', fontWeight: '600' }],
        'body-mobile': ['14px', { lineHeight: '19px', letterSpacing: '0%', fontWeight: '400' }],
        'button-text-mobile': ['14px', { lineHeight: 'auto', letterSpacing: '0.1em', fontWeight: '600' }], // 10% letter spacing
        'fine-print-mobile': ['12px', { lineHeight: 'auto', letterSpacing: '0%', fontWeight: '400' }],
        'footer-legal-mobile': ['10px', { lineHeight: 'auto', letterSpacing: '0%', fontWeight: '400' }],
      },
      borderRadius: {
        // Add specific radius values from the style guide
        'sm': '2px', // Use instead of calc(var(--radius) - 4px) if style guide prefers fixed value
        'DEFAULT': '5px', // Use instead of md: calc(var(--radius) - 2px) if style guide prefers fixed value
        'md': '5px', // Keep consistent or remove if DEFAULT covers it
        'lg': '5px', // Use instead of var(--radius) if style guide prefers fixed value
        'full': '9999px', // Keep for utilities
        // Use names like 'radius-sm' and 'radius-md' if preferred
        'radius-sm': '2px',
        'radius-md': '5px',
      },
      letterSpacing: {
        // Add specific letter spacing values if needed beyond fontSize config
        'button': '0.1em', // 10%
        'footer-link': '0.1em', // 10%
        'h3': '-0.02em', // -2%
      },
      keyframes: {
        "accordion-down": {
          from: { height: 0 },
          to: { height: "var(--radix-accordion-content-height)" },
        },
        "accordion-up": {
          from: { height: "var(--radix-accordion-content-height)" },
          to: { height: 0 },
        },
        "slide-up": {
          "0%": { transform: "translateY(100%)" },
          "100%": { transform: "translateY(0)" }
        }
      },
      animation: {
        "accordion-down": "accordion-down 0.2s ease-out",
        "accordion-up": "accordion-up 0.2s ease-out",
        "slide-up": "slide-up 0.4s ease-out",
      },
    },
  },
  plugins: [require("tailwindcss-animate")],
};
