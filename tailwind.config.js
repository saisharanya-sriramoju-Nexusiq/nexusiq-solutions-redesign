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
                nx: {
                    base: 'rgb(var(--nx-base) / <alpha-value>)',
                    alt: 'rgb(var(--nx-alt) / <alpha-value>)',
                    surface: 'rgb(var(--nx-surface) / <alpha-value>)',
                    elevated: 'rgb(var(--nx-elevated) / <alpha-value>)',
                    brand: 'rgb(var(--nx-brand) / <alpha-value>)',
                    accent: 'rgb(var(--nx-accent) / <alpha-value>)',
                    'accent-hover': 'rgb(var(--nx-accent-hover) / <alpha-value>)',
                    'accent-deep': 'rgb(var(--nx-accent-deep) / <alpha-value>)',
                    text: 'rgb(var(--nx-text) / <alpha-value>)',
                    text2: 'rgb(var(--nx-text-2) / <alpha-value>)',
                    muted: 'rgb(var(--nx-muted) / <alpha-value>)',
                },
                nexus: {
                    bg: 'hsl(var(--navy-base))',
                    surface: 'hsl(var(--navy-surface))',
                    card: 'hsl(var(--navy-card))',
                    elevated: 'hsl(var(--navy-elevated))',
                    border: 'hsl(var(--navy-border))',
                    brand: 'hsl(var(--aurora-blue))',
                    brand2: 'hsl(var(--aurora-blue))',
                    cyan: 'hsl(var(--aurora-cyan))',
                    highlight: 'hsl(var(--aurora-cyan))',
                    text: 'hsl(var(--navy-heading))',
                    subtext: 'hsl(var(--navy-text))',
                    muted: 'hsl(var(--navy-muted))',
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
            boxShadow: {
                'nx-glow': '0 0 0 1px rgb(var(--nx-accent) / 0.3), 0 18px 44px -20px rgb(var(--nx-accent) / 0.45)',
                'nx-focus': '0 0 40px rgb(var(--nx-accent) / 0.5), 0 0 80px rgb(var(--nx-accent) / 0.18)',
                'nx-card': '0 8px 30px -12px rgb(var(--nx-base) / 0.9)',
                'nx-line': '0 0 12px rgb(var(--nx-accent) / 0.8)',
                glow: '0 0 24px -2px rgb(var(--nx-accent) / 0.4)',
                'glow-sm': '0 0 16px -2px rgb(var(--nx-accent) / 0.3)',
                'glow-lg': '0 20px 60px -20px rgb(var(--nx-accent) / 0.35)',
                mega: '0 24px 80px -12px rgb(var(--nx-base) / 0.9), 0 -10px 30px -8px rgb(var(--nx-accent) / 0.2)',
                nav: '0 8px 30px rgb(var(--nx-base) / 0.5)',
            },
            fontFamily: {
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
