'use client'

import * as React from 'react'
import { cva, type VariantProps } from 'class-variance-authority'
import { cn } from '../../lib/utils'

const badgeVariants = cva(
  'inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2',
  {
    variants: {
      variant: {
        default:
          'border-transparent bg-primary text-primary-foreground shadow hover:bg-primary/80',
        secondary:
          'border-transparent bg-secondary text-secondary-foreground hover:bg-secondary/80',
        destructive:
          'border-transparent bg-red-500 text-white shadow hover:bg-red-500/80',
        outline: 'text-foreground',
        success:
          'border-transparent bg-emerald-500 text-white shadow hover:bg-emerald-500/80',
        warning:
          'border-transparent bg-amber-500 text-white shadow hover:bg-amber-500/80',
        info:
          'border-transparent bg-slate-blue-500 text-white shadow hover:bg-slate-blue-500/80',
        pill:
          'border-transparent bg-muted text-muted-foreground hover:bg-muted/80 rounded-full',
        glow:
          'border-transparent bg-primary text-primary-foreground shadow-glow animate-pulse-glow',
      },
    },
    defaultVariants: {
      variant: 'default',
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