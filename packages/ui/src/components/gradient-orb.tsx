'use client'

import * as React from 'react'
import { cn } from '../lib/utils'

interface GradientOrbProps extends React.HTMLAttributes<HTMLDivElement> {
  size?: 'sm' | 'md' | 'lg' | 'xl'
  color?: 'primary' | 'secondary' | 'accent' | 'custom'
  customGradient?: string
  blur?: boolean
  animate?: boolean
  opacity?: number
}

const GradientOrb = React.forwardRef<HTMLDivElement, GradientOrbProps>(
  ({ 
    className, 
    size = 'md', 
    color = 'primary', 
    customGradient,
    blur = true,
    animate = true,
    opacity = 0.6,
    ...props 
  }, ref) => {
    const sizeClasses = {
      sm: 'w-24 h-24',
      md: 'w-48 h-48',
      lg: 'w-72 h-72',
      xl: 'w-96 h-96',
    }

    const colorGradients = {
      primary: 'from-primary/60 via-primary/40 to-transparent',
      secondary: 'from-secondary/60 via-secondary/40 to-transparent',
      accent: 'from-accent/60 via-accent/40 to-transparent',
      custom: customGradient || 'from-primary/60 via-primary/40 to-transparent',
    }

    return (
      <div
        ref={ref}
        className={cn(
          'absolute rounded-full pointer-events-none',
          sizeClasses[size],
          animate && 'animate-float',
          className
        )}
        style={{ opacity }}
        {...props}
      >
        <div
          className={cn(
            'w-full h-full rounded-full bg-gradient-radial',
            colorGradients[color],
            blur && 'filter blur-3xl'
          )}
        />
      </div>
    )
  }
)
GradientOrb.displayName = 'GradientOrb'

const GradientMesh = React.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(
  ({ className, children, ...props }, ref) => {
    return (
      <div
        ref={ref}
        className={cn('relative overflow-hidden', className)}
        {...props}
      >
        {/* Background orbs */}
        <GradientOrb
          size="xl"
          color="primary"
          className="top-0 right-0 transform translate-x-1/2 -translate-y-1/2"
          opacity={0.3}
        />
        <GradientOrb
          size="lg"
          color="accent"
          className="bottom-0 left-0 transform -translate-x-1/2 translate-y-1/2"
          opacity={0.2}
        />
        <GradientOrb
          size="md"
          color="secondary"
          className="top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2"
          opacity={0.1}
        />
        
        {/* Content */}
        <div className="relative z-10">
          {children}
        </div>
      </div>
    )
  }
)
GradientMesh.displayName = 'GradientMesh'

export { GradientOrb, GradientMesh }