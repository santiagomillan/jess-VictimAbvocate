/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: ["class"],
  content: [
    './pages/**/*.{ts,tsx}',
    './components/**/*.{ts,tsx}',
    './app/**/*.{ts,tsx}',
    './src/**/*.{ts,tsx}',
    './src/styles/**/*.css'
  ],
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
      colors: {
        border: "var(--color-border)", /* gray-200 */
        input: "var(--color-input)", /* gray-200 */
        ring: "var(--color-ring)", /* teal-700 */
        background: "var(--color-background)", /* warmGray-50 */
        foreground: "var(--color-foreground)", /* gray-800 */
        primary: {
          DEFAULT: "var(--color-primary)", /* teal-700 */
          foreground: "var(--color-primary-foreground)", /* white */
        },
        secondary: {
          DEFAULT: "var(--color-secondary)", /* teal-400 */
          foreground: "var(--color-secondary-foreground)", /* white */
        },
        accent: {
          DEFAULT: "var(--color-accent)", /* amber-400 */
          foreground: "var(--color-accent-foreground)", /* gray-800 */
        },
        destructive: {
          DEFAULT: "var(--color-destructive)", /* red-500 */
          foreground: "var(--color-destructive-foreground)", /* white */
        },
        muted: {
          DEFAULT: "var(--color-muted)", /* warmGray-200 */
          foreground: "var(--color-muted-foreground)", /* gray-600 */
        },
        card: {
          DEFAULT: "var(--color-card)", /* warmGray-100 */
          foreground: "var(--color-card-foreground)", /* gray-800 */
        },
        popover: {
          DEFAULT: "var(--color-popover)", /* white */
          foreground: "var(--color-popover-foreground)", /* gray-800 */
        },
        success: {
          DEFAULT: "var(--color-success)", /* green-500 */
          foreground: "var(--color-success-foreground)", /* white */
        },
        warning: {
          DEFAULT: "var(--color-warning)", /* orange-500 */
          foreground: "var(--color-warning-foreground)", /* white */
        },
        error: {
          DEFAULT: "var(--color-error)", /* red-500 */
          foreground: "var(--color-error-foreground)", /* white */
        },
        brand: {
          primary: "var(--color-brand-primary)", /* brown-600 */
          secondary: "var(--color-brand-secondary)", /* warmGray-50 */
          accent: "var(--color-brand-accent)", /* orange-700 */
          trust: "var(--color-brand-trust)", /* warmGray-200 */
        },
        text: {
          primary: "var(--color-text-primary)", /* gray-900 */
          secondary: "var(--color-text-secondary)", /* gray-500 */
        },
        cta: {
          DEFAULT: "var(--color-cta)", /* orange-400 */
          foreground: "var(--color-cta-foreground)", /* white */
        },
      },
      fontFamily: {
        headline: ['Source Serif Pro', 'serif'],
        body: ['Inter', 'sans-serif'],
        cta: ['Poppins', 'sans-serif'],
        accent: ['Crimson Text', 'serif'],
      },
      borderRadius: {
        lg: "var(--radius-lg)", /* 24px */
        md: "var(--radius-md)", /* 12px */
        sm: "var(--radius-sm)", /* 8px */
      },
      spacing: {
        'base': 'var(--spacing-base)', /* 8px */
      },
      boxShadow: {
        'warm': '0 4px 20px rgba(44, 95, 93, 0.08)',
        'warm-lg': '0 8px 30px rgba(44, 95, 93, 0.15)',
        'brand': '0 4px 16px rgba(139, 117, 93, 0.12)',
      },
      keyframes: {
        "accordion-down": {
          from: { height: "0" },
          to: { height: "var(--radix-accordion-content-height)" },
        },
        "accordion-up": {
          from: { height: "var(--radix-accordion-content-height)" },
          to: { height: "0" },
        },
        "fade-in": {
          from: { opacity: "0", transform: "translateY(30px)" },
          to: { opacity: "1", transform: "translateY(0)" },
        },
        "pulse-gentle": {
          "0%, 100%": { opacity: "0.8" },
          "50%": { opacity: "1" },
        },
      },
      animation: {
        "accordion-down": "accordion-down 0.2s ease-out",
        "accordion-up": "accordion-up 0.2s ease-out",
        "fade-in": "fade-in 2.5s ease-out",
        "pulse-gentle": "pulse-gentle 3s ease-in-out infinite",
      },
    },
  },
  plugins: [],
}