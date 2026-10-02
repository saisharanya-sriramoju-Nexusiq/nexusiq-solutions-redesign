import { cn } from "@/lib/utils"

function Skeleton({
  className,
  ...props
}) {
  return (
    (<div
      className={cn("animate-pulse rounded-lg bg-nx-elevated/60", className)}
      {...props} />)
  );
}

export { Skeleton }