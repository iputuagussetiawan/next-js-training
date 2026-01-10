import React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "@/lib/utils"

const containerVariants = cva(
  "w-full px-4 sm:px-0",
  {
    variants: {
      size: {
        sm: "max-w-5xl",
        md: "max-w-6xl",
        lg: "max-w-7xl",
        xl: "max-w-[1440px]",
      },
      fluid: {
        true: "",
        false: "mx-auto",
      },
    },
    compoundVariants: [
      {
        fluid: true,
        className: "max-w-none",
      },
    ],
    defaultVariants: {
      size: "lg",
      fluid: false,
    },
  }
)

type ContainerProps =
  React.HTMLAttributes<HTMLDivElement> &
  VariantProps<typeof containerVariants>

const Container = React.forwardRef<HTMLDivElement, ContainerProps>(
  ({ className, size, fluid, ...props }, ref) => {
    return (
      <div
        ref={ref}
        className={cn(containerVariants({ size, fluid }), className)}
        {...props}
      />
    )
  }
)

Container.displayName = "Container"

export default Container
