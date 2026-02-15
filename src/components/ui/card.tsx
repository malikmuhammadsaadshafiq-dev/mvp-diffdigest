'use client'

import { cn } from '@/lib/utils'

interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode
}

export function Card({ className, children, ...props }: CardProps) {
  return (
    <div
      className={cn(
        "bg-bg-raised border border-border-default rounded-lg p-4 transition-colors duration-150",
        className
      )}
      {...props}
    >
      {children}
    </div>
  )
}