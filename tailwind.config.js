/** @type {import('tailwindcss').Config} */
// NexusIQ design system — Aurora Glow + Deep Navy palettes (see src/index.css)
module.exports = {
    darkMode: ["class"],
    content: ["./index.html", "./src/**/*.{ts,tsx,js,jsx}"],
    theme: {
        extend: {
            borderRadius: {
                lg: 'var(--radius)',
                md: 'calc(var(--radius) - 2px)',
                sm: 'calc(var(--radius) - 4px)'
            },
            colors: {
                background: 'hsl(var(--background))',
                foreground: 'hsl(var(--foreground))',
                card: {
                    DEFAULT: 'hsl(var(--card))',
                    foreground: 'hsl(var(--card-foreground))'
                },
                popover: {
                    DEFAULT: 'hsl(var(--popover))',
                    foreground: 'hsl(var(--popover-foreground))'
                },
                primary: {
                    DEFAULT: 'hsl(var(--primary))',
                    foreground: 'var(--primary-foreground)'
                },
                secondary: {
                    DEFAULT: 'hsl(var(--secondary))',
                    foreground: 'hsl(var(--secondary-foreground))'
                },
                muted: {
                    DEFAULT: 'hsl(var(--muted))',
                    foreground: 'var(--muted-foreground)'
                },
                accent: {
                    DEFAULT: 'hsl(var(--accent))',
                    foreground: 'hsl(var(--accent-foreground))'
                },
                destructive: {
                    DEFAULT: 'hsl(var(--destructive))',
                    foreground: 'hsl(var(--destructive-foreground))'
                },
                border: 'var(--border)',
                input: 'var(--input)',
                ring: 'hsl(var(--ring))',
                nexus: {
                    bg: 'rgb(var(--nx-white-rgb) / <alpha-value>)',
                    surface: 'rgb(var(--nx-alt-rgb) / <alpha-value>)',
                    card: 'rgb(var(--nx-card-rgb) / <alpha-value>)',
                    elevated: 'rgb(var(--nx-tint-rgb) / <alpha-value>)',
                    tint: 'rgb(var(--nx-tint-rgb) / <alpha-value>)',
                    border: 'var(--nx-border)',
                    brand: 'rgb(var(--nx-blue-rgb) / <alpha-value>)',
                    brand2: 'rgb(var(--nx-blue-rgb) / <alpha-value>)',
                    blue: 'rgb(var(--nx-blue-rgb) / <alpha-value>)',
                    cyan: 'rgb(var(--nx-cyan-rgb) / <alpha-value>)',
                    'cyan-hover': 'var(--nx-cyan-hover)',
                    highlight: 'rgb(var(--nx-cyan-rgb) / <alpha-value>)',
                    orange: 'rgb(var(--nx-orange-rgb) / <alpha-value>)',
                    navy: 'rgb(var(--nx-navy-rgb) / <alpha-value>)',
                    'navy-hover': 'var(--nx-navy-hover)',
                    'on-navy': 'var(--nx-footer-muted)',
                    text: 'rgb(var(--nx-navy-rgb) / <alpha-value>)',
                    heading: 'rgb(var(--nx-navy-rgb) / <alpha-value>)',
                    subtext: 'rgb(var(--nx-text-2-rgb) / <alpha-value>)',
                    muted: 'rgb(var(--nx-muted-rgb) / <alpha-value>)',
                },
                chart: {
                    '1': 'hsl(var(--chart-1))',
                    '2': 'hsl(var(--chart-2))',
                    '3': 'hsl(var(--chart-3))',
                    '4': 'hsl(var(--chart-4))',
                    '5': 'hsl(var(--chart-5))'
                },
                sidebar: {
                    DEFAULT: 'hsl(var(--sidebar-background))',
                    foreground: 'hsl(var(--sidebar-foreground))',
                    primary: 'hsl(var(--sidebar-primary))',
                    'primary-foreground': 'hsl(var(--sidebar-primary-foreground))',
                    accent: 'hsl(var(--sidebar-accent))',
                    'accent-foreground': 'hsl(var(--sidebar-accent-foreground))',
                    border: 'hsl(var(--sidebar-border))',
                    ring: 'hsl(var(--sidebar-ring))'
                }
            },
            fontFamily: {
                display: ['Orbitron', 'Gotham', 'system-ui', 'sans-serif'],
                gotham: ['Gotham', 'system-ui', 'sans-serif'],
                sans: ['Gotham', 'system-ui', 'sans-serif'],
            },
            keyframes: {
                'accordion-down': {
                    from: { height: '0' },
                    to: { height: 'var(--radix-accordion-content-height)' }
                },
                'accordion-up': {
                    from: { height: 'var(--radix-accordion-content-height)' },
                    to: { height: '0' }
                }
            },
            animation: {
                'accordion-down': 'accordion-down 0.2s ease-out',
                'accordion-up': 'accordion-up 0.2s ease-out'
            }
        }
    },
    plugins: [require("tailwindcss-animate")],
}
