import * as React from "react"
import { cva } from "class-variance-authority";

import { cn } from "@/lib/utils"

const badgeVariants = cva(
  "inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-nx-accent-hover focus:ring-offset-2 focus:ring-offset-nx-base",
  {
    variants: {
      variant: {
        default:
          "border-nx-accent/30 bg-nx-accent/10 text-nx-accent hover:bg-nx-accent/15",
        secondary:
          "border-nx-accent/[0.16] bg-nx-surface text-nx-text hover:bg-nx-elevated",
        destructive:
          "border-destructive/30 bg-destructive/10 text-destructive hover:bg-destructive/15",
        outline: "border-nx-accent/[0.16] text-foreground",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  }
)

function Badge({
  className,
  variant,
  ...props
}) {
  return (<div className={cn(badgeVariants({ variant }), className)} {...props} />);
}

export { Badge, badgeVariants }