/** @type {import('tailwindcss').Config} */
// NexusIQ design system — all colors come from the CSS tokens in src/index.css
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
            boxShadow: {
                glow: '0 0 24px -2px hsl(var(--brand-accent) / 0.4)',
                'glow-sm': '0 0 16px -2px hsl(var(--brand-accent) / 0.3)',
                'glow-lg': '0 20px 60px -20px hsl(var(--brand-accent) / 0.35)',
                mega: '0 24px 80px -12px hsl(var(--bg-base) / 0.9), 0 -10px 30px -8px hsl(var(--brand-accent) / 0.2)',
                nav: '0 8px 30px hsl(var(--bg-base) / 0.5)',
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
                success: 'hsl(var(--success))',
                warning: 'hsl(var(--warning))',
                border: 'var(--border)',
                input: 'var(--input)',
                ring: 'hsl(var(--ring))',
                brand: {
                    DEFAULT: 'hsl(var(--brand-accent))',
                    hover: 'hsl(var(--brand-accent-hover))',
                    deep: 'hsl(var(--brand-accent-deep))',
                    navy: 'hsl(var(--brand-navy))',
                },
                nexus: {
                    bg: 'hsl(var(--bg-base))',
                    surface: 'hsl(var(--bg-alt))',
                    card: 'hsl(var(--surface))',
                    elevated: 'hsl(var(--surface-elevated))',
                    border: 'hsl(var(--brand-accent) / calc(0.16 * <alpha-value>))',
                    'border-strong': 'hsl(var(--brand-accent) / calc(0.4 * <alpha-value>))',
                    brand: 'hsl(var(--brand-accent-deep))',
                    brand2: 'hsl(var(--brand-accent))',
                    cyan: 'hsl(var(--brand-accent))',
                    highlight: 'hsl(var(--brand-accent-hover))',
                    text: 'hsl(var(--text-primary))',
                    heading: 'hsl(var(--text-primary))',
                    subtext: 'hsl(var(--text-primary) / calc(0.88 * <alpha-value>))',
                    muted: 'hsl(var(--text-secondary))',
                    faint: 'hsl(var(--text-muted))',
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
                    border: 'hsl(var(--sidebar-border) / 0.16)',
                    ring: 'hsl(var(--sidebar-ring))'
                }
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
