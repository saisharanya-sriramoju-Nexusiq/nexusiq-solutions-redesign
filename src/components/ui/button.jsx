import * as React from "react"
import { Slot } from "@radix-ui/react-slot"
import { cva } from "class-variance-authority";

import { cn } from "@/lib/utils"

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-lg text-sm font-semibold transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-nx-accent-hover focus-visible:ring-offset-2 focus-visible:ring-offset-nx-base disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0",
  {
    variants: {
      variant: {
        // Primary: solid cyan, navy text, glow on hover
        default:
          "bg-nx-accent text-nx-brand hover:-translate-y-px hover:bg-nx-accent-hover hover:shadow-glow",
        destructive:
          "bg-destructive text-destructive-foreground hover:bg-destructive/90",
        // Secondary: 1px cyan outline, cyan text
        outline:
          "border border-nx-accent bg-transparent text-nx-accent hover:bg-nx-accent/10 hover:text-nx-accent-hover",
        secondary:
          "border border-nx-accent/[0.16] bg-nx-surface text-nx-text hover:border-nx-accent/50 hover:bg-nx-elevated",
        ghost: "text-nx-text hover:bg-nx-accent/10 hover:text-nx-accent",
        // Tertiary: text link
        link: "text-nx-accent underline-offset-4 hover:text-nx-accent-hover hover:underline",
      },
      size: {
        default: "h-10 px-5 py-2",
        sm: "h-9 rounded-lg px-3 text-xs",
        lg: "h-12 rounded-xl px-8 text-base",
        icon: "h-10 w-10",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
)

const Button = React.forwardRef(({ className, variant, size, asChild = false, ...props }, ref) => {
  const Comp = asChild ? Slot : "button"
  return (
    (<Comp
      className={cn(buttonVariants({ variant, size, className }))}
      ref={ref}
      {...props} />)
  );
})
Button.displayName = "Button"

export { Button, buttonVariants }