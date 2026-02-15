'use client'

import { cn } from '@/lib/utils'
import { forwardRef } from 'react'

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  error?: string
}

export const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ className, error, ...props }, ref) => {
    return (
      <div className="w-full">
        <input
          ref={ref}
          className={cn(
            "flex w-full h-8 px-3 rounded-md border bg-transparent text-sm text-text-primary placeholder:text-text-tertiary",
            "focus-visible:outline-none focus-visible:border-accent focus-visible:ring-1 focus-visible:ring-accent/20",
            "transition-all duration-150",
            error ? "border-semantic-error focus-visible:border-semantic-error focus-visible:ring-semantic-error/20" : "border-border-default",
            className
          )}
          {...props}
        />
        {error && (
          <p className="mt-1.5 text-xs text-semantic-error">{error}</p>
        )}
      </div>
    )
  }
)
Input.displayName = "Input"