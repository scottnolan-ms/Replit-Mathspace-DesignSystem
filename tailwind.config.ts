module.exports = {
  content: ["./client/index.html", "./client/src/**/*.{js,jsx,ts,tsx}",
    "./src/**/*.{html,js,ts,jsx,tsx}",
    "app/**/*.{ts,tsx}",
    "components/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        "ms-heading": "var(--ms-font-heading)",
        "ms-body": "var(--ms-font-body)",
        "body-body": "var(--body-body-font-family)",
        "body-body-s": "var(--body-body-s-font-family)",
        "body-body-s-strong": "var(--body-body-s-strong-font-family)",
        "headings-heading-m": "var(--headings-heading-m-font-family)",
        "headings-heading-XS": "var(--headings-heading-XS-font-family)",
        "label-label-XS-strong": "var(--label-label-XS-strong-font-family)",
        sans: [
          "ui-sans-serif",
          "system-ui",
          "sans-serif",
          '"Apple Color Emoji"',
          '"Segoe UI Emoji"',
          '"Segoe UI Symbol"',
          '"Noto Color Emoji"',
        ],
      },
      boxShadow: {
        "level-01": "var(--level-01)",
        "level-02": "var(--level-02)",
        "level-03": "var(--level-03)",
      },
      colors: {
        ms: {
          bg: "var(--ms-color-bg)",
          surface: {
            lower: "var(--ms-color-surface-lower)",
            low: "var(--ms-color-surface-low)",
            DEFAULT: "var(--ms-color-surface)",
            high: "var(--ms-color-surface-high)",
            highest: "var(--ms-color-surface-highest)",
          },
          text: {
            DEFAULT: "var(--ms-color-text)",
            muted: "var(--ms-color-text-muted)",
            faint: "var(--ms-color-text-faint)",
          },
          line: "var(--ms-color-border)",
          "line-subtle": "var(--ms-color-border-subtle)",
          brand: {
            DEFAULT: "var(--ms-color-brand)",
            on: "var(--ms-color-brand-on)",
            container: "var(--ms-color-brand-container)",
            "container-on": "var(--ms-color-brand-container-on)",
            subtle: "var(--ms-color-brand-subtle)",
          },
          success: { DEFAULT: "var(--ms-color-success)", subtle: "var(--ms-color-success-subtle)" },
          warning: { DEFAULT: "var(--ms-color-warning)", subtle: "var(--ms-color-warning-subtle)" },
          danger: { DEFAULT: "var(--ms-color-danger)", subtle: "var(--ms-color-danger-subtle)" },
          info: { DEFAULT: "var(--ms-color-info)", subtle: "var(--ms-color-info-subtle)" },
        },
        border: "hsl(var(--border))",
        input: "hsl(var(--input))",
        ring: "hsl(var(--ring))",
        background: "hsl(var(--background))",
        foreground: "hsl(var(--foreground))",
        primary: {
          DEFAULT: "hsl(var(--primary))",
          foreground: "hsl(var(--primary-foreground))",
        },
        secondary: {
          DEFAULT: "hsl(var(--secondary))",
          foreground: "hsl(var(--secondary-foreground))",
        },
        destructive: {
          DEFAULT: "hsl(var(--destructive))",
          foreground: "hsl(var(--destructive-foreground))",
        },
        muted: {
          DEFAULT: "hsl(var(--muted))",
          foreground: "hsl(var(--muted-foreground))",
        },
        accent: {
          DEFAULT: "hsl(var(--accent))",
          foreground: "hsl(var(--accent-foreground))",
        },
        popover: {
          DEFAULT: "hsl(var(--popover))",
          foreground: "hsl(var(--popover-foreground))",
        },
        card: {
          DEFAULT: "hsl(var(--card))",
          foreground: "hsl(var(--card-foreground))",
        },
      },
      borderRadius: {
        lg: "var(--radius)",
        md: "calc(var(--radius) - 2px)",
        sm: "calc(var(--radius) - 4px)",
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
      },
      animation: {
        "accordion-down": "accordion-down 0.2s ease-out",
        "accordion-up": "accordion-up 0.2s ease-out",
      },
    },
    container: { center: true, padding: "2rem", screens: { "2xl": "1400px" } },
  },
  plugins: [require("tailwindcss-animate"), require("@tailwindcss/typography")],
  darkMode: ["class"],
};
