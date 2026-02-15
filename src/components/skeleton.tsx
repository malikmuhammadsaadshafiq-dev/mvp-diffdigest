'use client'

import { Card } from './ui/card'

export function Skeleton() {
  return (
    <Card className="p-4 h-[280px] flex flex-col">
      <div className="flex items-start justify-between gap-3 mb-3">
        <div className="h-4 bg-bg-hover rounded w-3/4 animate-shimmer" />
        <div className="flex gap-1">
          <div className="w-5 h-5 rounded bg-bg-hover animate-shimmer" />
        </div>
      </div>
      
      <div className="flex items-center gap-3 mb-4">
        <div className="h-3 bg-bg-hover rounded w-20 animate-shimmer" />
        <div className="h-3 bg-bg-hover rounded w-24 animate-shimmer" />
      </div>
      
      <div className="flex-1 space-y-2">
        <div className="h-3 bg-bg-hover rounded w-full animate-shimmer" />
        <div className="h-3 bg-bg-hover rounded w-full animate-shimmer" />
        <div className="h-3 bg-bg-hover rounded w-2/3 animate-shimmer" />
      </div>
      
      <div className="flex items-center justify-between mt-4 pt-3 border-t border-border-default">
        <div className="h-5 bg-bg-hover rounded w-16 animate-shimmer" />
        <div className="flex gap-1">
          <div className="w-7 h-7 rounded bg-bg-hover animate-shimmer" />
          <div className="w-7 h-7 rounded bg-bg-hover animate-shimmer" />
        </div>
      </div>
    </Card>
  )
}