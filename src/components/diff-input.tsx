'use client'

import { Button } from './ui/button'
import { Input } from './ui/input'
import { Card } from './ui/card'
import { Loader2, Sparkles } from 'lucide-react'

interface DiffInputProps {
  diffInput: string
  setDiffInput: (value: string) => void
  commitTitle: string
  setCommitTitle: (value: string) => void
  authorName: string
  setAuthorName: (value: string) => void
  errors: Record<string, string>
  onSubmit: (e: React.FormEvent) => void
  isSubmitting: boolean
}

export function DiffInput({
  diffInput,
  setDiffInput,
  commitTitle,
  setCommitTitle,
  authorName,
  setAuthorName,
  errors,
  onSubmit,
  isSubmitting
}: DiffInputProps) {
  return (
    <Card className="p-6">
      <form onSubmit={onSubmit} className="space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="space-y-1.5">
            <label className="text-xs font-medium text-text-primary uppercase tracking-wide">
              Change Title
            </label>
            <Input
              value={commitTitle}
              onChange={(e) => setCommitTitle(e.target.value)}
              placeholder="e.g., Update payment processing logic"
              error={errors.title}
            />
          </div>
          <div className="space-y-1.5">
            <label className="text-xs font-medium text-text-primary uppercase tracking-wide">
              Author Name
            </label>
            <Input
              value={authorName}
              onChange={(e) => setAuthorName(e.target.value)}
              placeholder="e.g., Sarah Chen"
              error={errors.author}
            />
          </div>
        </div>
        
        <div className="space-y-1.5">
          <label className="text-xs font-medium text-text-primary uppercase tracking-wide">
            Git Diff Content
          </label>
          <textarea
            id="diff-textarea"
            value={diffInput}
            onChange={(e) => setDiffInput(e.target.value)}
            placeholder={`Paste your git diff here...
e.g.
diff --git a/src/app.ts b/src/app.ts
index 1234..5678 100644
--- a/src/app.ts
+++ b/src/app.ts
@@ -10,5 +10,5 @@
- const port = 3000;
+ const port = process.env.PORT || 3000;`}
            className={`w-full min-h-[160px] px-3 py-2 rounded-md border bg-transparent text-sm text-text-primary placeholder:text-text-tertiary font-mono text-xs leading-relaxed resize-y focus-visible:outline-none focus-visible:border-accent focus-visible:ring-1 focus-visible:ring-accent/20 transition-all duration-150 ${
              errors.diff ? 'border-semantic-error focus-visible:border-semantic-error focus-visible:ring-semantic-error/20' : 'border-border-default'
            }`}
          />
          {errors.diff && (
            <p className="text-xs text-semantic-error">{errors.diff}</p>
          )}
        </div>
        
        <div className="flex items-center justify-between pt-2">
          <p className="text-xs text-text-secondary">
            Paste the output of <code className="bg-bg-hover px-1 py-0.5 rounded text-text-primary">git diff</code> to generate a business summary
          </p>
          <Button 
            type="submit" 
            isLoading={isSubmitting}
            className="flex items-center gap-2"
          >
            {!isSubmitting && <Sparkles className="w-3.5 h-3.5" />}
            Generate Summary
          </Button>
        </div>
      </form>
    </Card>
  )
}