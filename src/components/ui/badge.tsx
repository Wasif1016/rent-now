import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "@/lib/utils"

const badgeVariants = cva(
  "inline-flex items-center rounded-full px-2.5 py-0.5 text-[10px] font-bold transition-colors",
  {
    variants: {
      variant: {
        default:
          "bg-lime text-ink",
        secondary:
          "bg-w06 text-foreground",
        destructive:
          "bg-red-500/10 text-red-500 border border-red-500/20",
        success:
          "bg-green-500/10 text-green-500 border border-green-500/20",
        warning:
          "bg-amber-500/10 text-amber-500 border border-amber-500/20",
        info:
          "bg-blue-500/10 text-blue-500 border border-blue-500/20",
        outline: "border border-w10 text-foreground",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  }
)

export interface BadgeProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof badgeVariants> {}

function Badge({ className, variant, ...props }: BadgeProps) {
  return (
    <div className={cn(badgeVariants({ variant }), className)} {...props} />
  )
}

export { Badge, badgeVariants }

