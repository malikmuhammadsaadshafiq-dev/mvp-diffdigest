'use client'

import { Card } from './ui/card'
import { Button } from './ui/button'
import { Trash2, RefreshCw, AlertTriangle, Shield, Calendar, User } from 'lucide-react'

interface DiffItem {
  id: string
  title: string
  rawDiff: string
  businessSummary: string
  author: string
  date: string
  status: 'pending' | 'processed' | 'completed'
  hasBreakingChanges: boolean
  securityImpact: 'none' | 'low' | 'high'
  category: 'feature' | 'fix' | 'security' | 'refactor'
}

interface SummaryCardProps {
  item: DiffItem
  onDelete: () => void
  onRegenerate: () => void
}

export function SummaryCard({ item, onDelete, onRegenerate }: SummaryCardProps) {
  return (
    <Card className="flex flex-col h-full group hover:border-border-strong transition-all duration-150">
      <div className="flex items-start justify-between gap-3 mb-3">
        <h3 className="text-sm font-semibold text-text-primary leading-tight line-clamp-2">
          {item.title}
        </h3>
        <div className="flex gap-1 shrink-0">
          {item.hasBreakingChanges && (
            <span className="w-5 h-5 rounded flex items-center justify-center bg-semantic-error/10 text-semantic-error" title="Breaking Change">
              <AlertTriangle className="w-3 h-3" />
            </span>
          )}
          {item.securityImpact !== 'none' && (
            <span className="w-5 h-5 rounded flex items-center justify-center bg-semantic-warning/10 text-semantic-warning" title="Security Impact">
              <Shield className="w-3 h-3" />
            </span>
          )}
        </div>
      </div>
      
      <div className="flex items-center gap-3 text-xs text-text-secondary mb-3">
        <span className="flex items-center gap-1">
          <User className="w-3 h-3" />
          {item.author}
        </span>
        <span className="flex items-center gap-1">
          <Calendar className="w-3 h-3" />
          {item.date}
        </span>
      </div>
      
      <div className="flex-1">
        <p className="text-sm text-text-secondary leading-relaxed line-clamp-4">
          {item.businessSummary || "Processing business summary..."}
        </p>
      </div>
      
      <div className="flex items-center justify-between gap-2 mt-4 pt-3 border-t border-border-default">
        <span className={`text-[10px] px-2 py-0.5 rounded-full font-medium uppercase tracking-wide ${
          item.category === 'security' ? 'bg-semantic-warning/10 text-semantic-warning' :
          item.category === 'fix' ? 'bg-semantic-error/10 text-semantic-error' :
          item.category === 'refactor' ? 'bg-text-tertiary/10 text-text-tertiary' :
          'bg-semantic-success/10 text-semantic-success'
        }`}>
          {item.category}
        </span>
        
        <div className="flex gap-1">
          <Button 
            variant="ghost" 
            size="sm" 
            onClick={onRegenerate}
            className="h-7 w-7 p-0"
            title="Regenerate summary"
          >
            <RefreshCw className="w-3.5 h-3.5" />
          </Button>
          <Button 
            variant="ghost" 
            size="sm" 
            onClick={onDelete}
            className="h-7 w-7 p-0 hover:text-semantic-error"
            title="Delete summary"
          >
            <Trash2 className="w-3.5 h-3.5" />
          </Button>
        </div>
      </div>
    </Card>
  )
}