import * as React from "react"

import { cn } from "@/lib/utils"

const Textarea = React.forwardRef(({ className, ...props }, ref) => {
  return (
    (<textarea
      className={cn(
        "flex min-h-[96px] w-full rounded-lg border border-nx-accent/[0.16] bg-nx-surface px-3.5 py-2.5 text-base text-foreground transition-colors placeholder:text-muted-foreground/80 hover:border-nx-accent/40 focus-visible:border-nx-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-nx-accent/40 aria-[invalid=true]:border-destructive aria-[invalid=true]:focus-visible:ring-destructive/40 disabled:cursor-not-allowed disabled:opacity-50 md:text-sm",
        className
      )}
      ref={ref}
      {...props} />)
  );
})
Textarea.displayName = "Textarea"

export { Textarea }