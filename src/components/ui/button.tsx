import * as React from "react"
import { Slot } from "@radix-ui/react-slot"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "@/lib/utils"

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-xl text-sm font-bold ring-offset-background transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0 transform hover:scale-105 active:scale-95 shadow-lg hover:shadow-xl",
  {
    variants: {
      variant: {
        default: "bg-gradient-to-r from-[hsl(var(--cosmic-primary))] to-[hsl(var(--cosmic-secondary))] text-white hover:opacity-90 shadow-[hsl(var(--cosmic-primary))]/25",
        destructive: "bg-gradient-to-r from-destructive to-[hsl(var(--cosmic-tertiary))] text-destructive-foreground hover:opacity-90 shadow-destructive/25",
        outline: "border-2 border-[hsl(var(--cosmic-primary))] bg-transparent text-[hsl(var(--cosmic-primary))] hover:bg-[hsl(var(--cosmic-primary))]/10 hover:text-[hsl(var(--cosmic-primary))]",
        secondary: "bg-gradient-to-r from-[hsl(var(--cosmic-galaxy))] to-[hsl(var(--cosmic-tail))] text-white hover:opacity-90 shadow-[hsl(var(--cosmic-galaxy))]/25",
        ghost: "hover:bg-[hsl(var(--cosmic-primary))]/10 hover:text-[hsl(var(--cosmic-primary))] text-[hsl(var(--cosmic-primary))]",
        link: "text-[hsl(var(--cosmic-primary))] underline-offset-4 hover:underline",
        success: "bg-gradient-to-r from-[hsl(var(--cosmic-nebula))] to-[hsl(var(--cosmic-galaxy))] text-white hover:opacity-90 shadow-[hsl(var(--cosmic-nebula))]/25",
        warning: "bg-gradient-to-r from-[hsl(var(--cosmic-star))] to-[hsl(var(--cosmic-tertiary))] text-white hover:opacity-90 shadow-[hsl(var(--cosmic-star))]/25",
      },
      size: {
        default: "h-12 px-6 py-3",
        sm: "h-9 rounded-lg px-4",
        lg: "h-14 rounded-xl px-8 text-base",
        icon: "h-12 w-12",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
)

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : "button"
    return (
      <Comp
        className={cn(buttonVariants({ variant, size, className }))}
        ref={ref}
        {...props}
      />
    )
  }
)
Button.displayName = "Button"

export { Button, buttonVariants }