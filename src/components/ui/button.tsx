'use client'

import { cn } from '@/lib/utils'
import { Loader2 } from 'lucide-react'

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'ghost'
  size?: 'sm' | 'md'
  isLoading?: boolean
}

export function Button({ 
  className, 
  variant = 'primary', 
  size = 'md',
  isLoading,
  children,
  disabled,
  ...props 
}: ButtonProps) {
  return (
    <button
      className={cn(
        "inline-flex items-center justify-center font-medium transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed",
        {
          'h-8 px-3 text-xs': size === 'sm',
          'h-9 px-4 text-[13px]': size === 'md',
        },
        {
          'bg-accent text-white hover:bg-accent-hover shadow-sm': variant === 'primary',
          'bg-bg-raised border border-border-default text-text-primary hover:bg-bg-hover hover:border-border-strong': variant === 'secondary',
          'bg-transparent text-text-secondary hover:text-text-primary hover:bg-bg-hover': variant === 'ghost',
        },
        "rounded-md",
        className
      )}
      disabled={disabled || isLoading}
      {...props}
    >
      {isLoading && <Loader2 className="w-3.5 h-3.5 mr-2 animate-spin" />}
      {children}
    </button>
  )
}