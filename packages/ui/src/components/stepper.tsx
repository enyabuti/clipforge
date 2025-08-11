'use client'

import * as React from 'react'
import { Check, Circle, Clock } from 'lucide-react'
import { cn } from '../lib/utils'
import { Badge } from './ui/badge'

export interface StepperStep {
  id: string
  title: string
  description?: string
  status: 'pending' | 'current' | 'completed' | 'error'
}

interface StepperProps extends React.HTMLAttributes<HTMLDivElement> {
  steps: StepperStep[]
  orientation?: 'horizontal' | 'vertical'
}

const Stepper = React.forwardRef<HTMLDivElement, StepperProps>(
  ({ className, steps, orientation = 'horizontal', ...props }, ref) => {
    return (
      <div
        ref={ref}
        className={cn(
          'flex',
          orientation === 'horizontal' ? 'flex-row items-center space-x-4' : 'flex-col space-y-4',
          className
        )}
        {...props}
      >
        {steps.map((step, index) => (
          <div
            key={step.id}
            className={cn(
              'flex items-center',
              orientation === 'horizontal' ? 'flex-row' : 'flex-col'
            )}
          >
            <div className="flex items-center space-x-3">
              <div
                className={cn(
                  'flex h-8 w-8 items-center justify-center rounded-full border-2 transition-colors duration-300',
                  {
                    'border-muted bg-muted text-muted-foreground': step.status === 'pending',
                    'border-primary bg-primary text-primary-foreground shadow-glow animate-pulse': step.status === 'current',
                    'border-green-500 bg-green-500 text-white': step.status === 'completed',
                    'border-red-500 bg-red-500 text-white': step.status === 'error',
                  }
                )}
              >
                {step.status === 'completed' && <Check className="h-4 w-4" />}
                {step.status === 'current' && <Clock className="h-4 w-4" />}
                {(step.status === 'pending' || step.status === 'error') && (
                  <Circle className="h-4 w-4" />
                )}
              </div>

              <div className="flex-1">
                <div className="flex items-center space-x-2">
                  <h3
                    className={cn(
                      'text-sm font-medium transition-colors duration-300',
                      {
                        'text-muted-foreground': step.status === 'pending',
                        'text-foreground': step.status === 'current',
                        'text-green-600': step.status === 'completed',
                        'text-red-600': step.status === 'error',
                      }
                    )}
                  >
                    {step.title}
                  </h3>
                  <Badge
                    variant={
                      step.status === 'completed'
                        ? 'success'
                        : step.status === 'error'
                        ? 'destructive'
                        : step.status === 'current'
                        ? 'glow'
                        : 'outline'
                    }
                    className="text-xs"
                  >
                    {step.status}
                  </Badge>
                </div>
                {step.description && (
                  <p className="text-xs text-muted-foreground mt-1">
                    {step.description}
                  </p>
                )}
              </div>
            </div>

            {orientation === 'horizontal' && index < steps.length - 1 && (
              <div className="h-px w-12 bg-border mx-4" />
            )}
            {orientation === 'vertical' && index < steps.length - 1 && (
              <div className="w-px h-8 bg-border ml-4" />
            )}
          </div>
        ))}
      </div>
    )
  }
)
Stepper.displayName = 'Stepper'

export { Stepper }