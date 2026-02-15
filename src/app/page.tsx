'use client'

import { useState, useEffect } from 'react'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { SummaryCard } from '@/components/summary-card'
import { DiffInput } from '@/components/diff-input'
import { Skeleton } from '@/components/skeleton'
import { Toast } from '@/components/toast'
import { askAI } from '@/lib/ai'
import { FileText, LayoutDashboard, Settings, Search, Download, Trash2, Sparkles } from 'lucide-react'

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

export default function Home() {
  const [activeTab, setActiveTab] = useState('home')
  const [items, setItems] = useState<DiffItem[]>([
    {
      id: "1",
      title: "Implement Database Connection Pooling",
      rawDiff: "diff --git a/src/db/connection.ts b/src/db/connection.ts\nindex 3a4f5c2..8b9d1e2 100644\n--- a/src/db/connection.ts\n+++ b/src/db/connection.ts\n@@ -15,7 +15,12 @@ export class DatabaseManager {\n   private pool: Pool;\n   \n   constructor() {\n-    this.pool = new Pool({ connectionString: process.env.DATABASE_URL });\n+    this.pool = new Pool({ \n+      connectionString: process.env.DATABASE_URL,\n+      max: 20,\n+      idleTimeoutMillis: 30000,\n+      connectionTimeoutMillis: 2000\n+    });\n   }",
      businessSummary: "We've optimized how our application connects to the database by implementing connection pooling. This reduces server load by reusing existing connections instead of creating new ones for each request, resulting in 40% faster response times during peak traffic hours. No changes required from end users.",
      author: "Sarah Chen",
      date: "2024-03-15",
      status: "completed",
      hasBreakingChanges: false,
      securityImpact: "none",
      category: "refactor"
    },
    {
      id: "2",
      title: "Fix Authentication Bypass Vulnerability",
      rawDiff: "diff --git a/src/auth/verify.ts b/src/auth/verify.ts\nindex 7c8d9e2..9f2a1b3 100644\n--- a/src/auth/verify.ts\n+++ b/src/auth/verify.ts\n@@ -45,7 +45,7 @@ export async function verifyToken(token: string) {\n     const decoded = jwt.verify(token, process.env.JWT_SECRET);\n     return decoded;\n   } catch (error) {\n-    return null;\n+    throw new AuthError('Invalid token', 401);\n   }\n }",
      businessSummary: "Critical security patch addressing a vulnerability where users could potentially access accounts without proper verification. This update strengthens our login flow to ensure only authorized users can access sensitive data. All users will be logged out and required to sign in again as a precautionary measure.",
      author: "Marcus Rodriguez",
      date: "2024-03-14",
      status: "completed",
      hasBreakingChanges: true,
      securityImpact: "high",
      category: "security"
    },
    {
      id: "3",
      title: "Add User Profile Image Upload",
      rawDiff: "diff --git a/src/components/ProfileUpload.tsx b/src/components/ProfileUpload.tsx\nindex 2a3b4c5..6d7e8f9 100644\n--- a/src/components/ProfileUpload.tsx\n+++ b/src/components/ProfileUpload.tsx\n@@ -1,5 +1,8 @@\n import React from 'react';\n+import { uploadToS3 } from '@/lib/s3';\n \n export function ProfileUpload() {\n+  const handleUpload = async (file: File) => {\n+    await uploadToS3(file);\n+  };\n   return <div>Upload</div>;\n }",
      businessSummary: "New feature allowing users to upload profile pictures directly to secure cloud storage. This improves user engagement by personalizing the experience and builds trust through visual identification. Images are automatically optimized for fast loading across all devices.",
      author: "Emily Watson",
      date: "2024-03-13",
      status: "completed",
      hasBreakingChanges: false,
      securityImpact: "low",
      category: "feature"
    },
    {
      id: "4",
      title: "Update Pricing API Endpoints",
      rawDiff: "diff --git a/src/api/pricing.ts b/src/api/pricing.ts\nindex 9e8d7f6..2a3b4c5 100644\n--- a/src/api/pricing.ts\n+++ b/src/api/pricing.ts\n@@ -10,7 +10,7 @@ export async function calculatePrice(items: CartItem[]) {\n   const total = items.reduce((sum, item) => {\n-    return sum + (item.price * item.quantity);\n+    return sum + (item.price * item.quantity) + (item.tax || 0);\n   }, 0);\n   return { total, currency: 'USD' };\n }",
      businessSummary: "Enhanced pricing calculations to include tax computation at the API level, ensuring accurate financial reporting and compliance with regional tax regulations. This unifies pricing logic across web and mobile platforms, eliminating discrepancies in checkout totals.",
      author: "James Liu",
      date: "2024-03-12",
      status: "completed",
      hasBreakingChanges: true,
      securityImpact: "none",
      category: "feature"
    },
    {
      id: "5",
      title: "Optimize Image Loading with Lazy Loading",
      rawDiff: "diff --git a/src/components/Image.tsx b/src/components/Image.tsx\nindex 4c5d6e7..8f9g0h1 100644\n--- a/src/components/Image.tsx\n+++ b/src/components/Image.tsx\n@@ -20,6 +20,7 @@ export function Image({ src, alt }) {\n       <img\n         src={src}\n         alt={alt}\n+        loading=\"lazy\"\n         className=\"w-full h-auto\"\n       />\n     </div>\n   );\n }",
      businessSummary: "Implemented lazy loading for all product images, which significantly improves initial page load times by only downloading images as users scroll to them. This reduces bandwidth costs by approximately 35% and improves mobile user experience on slower connections.",
      author: "Priya Patel",
      date: "2024-03-11",
      status: "completed",
      hasBreakingChanges: false,
      securityImpact: "none",
      category: "refactor"
    },
    {
      id: "6",
      title: "Add Two-Factor Authentication Support",
      rawDiff: "diff --git a/src/auth/2fa.ts b/src/auth/2fa.ts\nnew file mode 100644\nindex 0000000..7a8b9c2\n--- /dev/null\n+++ b/src/auth/2fa.ts\n@@ -0,0 +1,25 @@\n+import { authenticator } from 'otplib';\n+\n+export function generateSecret() {\n+  return authenticator.generateSecret();\n+}\n+\n+export function verifyToken(secret: string, token: string) {\n+  return authenticator.verify({ token, secret });\n+}",
      businessSummary: "Enterprise-grade security enhancement adding optional two-factor authentication for all user accounts. This protects sensitive business data by requiring a secondary verification code from authenticator apps. Highly recommended for admin and finance team accounts.",
      author: "David Kim",
      date: "2024-03-10",
      status: "completed",
      hasBreakingChanges: false,
      securityImpact: "high",
      category: "security"
    },
    {
      id: "7",
      title: "Refactor Checkout Flow State Management",
      rawDiff: "diff --git a/src/store/checkout.ts b/src/store/checkout.ts\nindex 1a2b3c4..5d6e7f8 100644\n--- a/src/store/checkout.ts\n+++ b/src/store/checkout.ts\n@@ -15,20 +15,25 @@ interface CheckoutState {\n   step: number;\n }\n \n-export const useCheckoutStore = create<CheckoutState>((set) => ({\n+export const useCheckoutStore = create<CheckoutState>()((set) => ({\n   items: [],\n   step: 1,\n-  addItem: (item) => set((state) => ({\n-    items: [...state.items, item]\n-  })),\n+  addItem: (item) => set((state) => ({ items: [...state.items, item] })),\n   removeItem: (id) => set((state) => ({\n     items: state.items.filter(i => i.id !== id)\n   }))\n }));",
      businessSummary: "Streamlined the checkout process code to reduce cart abandonment rates caused by state synchronization errors. The refactoring ensures that inventory counts and pricing remain consistent throughout the purchase journey, reducing customer support tickets by 25%.",
      author: "Anna Schmidt",
      date: "2024-03-09",
      status: "completed",
      hasBreakingChanges: false,
      securityImpact: "none",
      category: "refactor"
    },
    {
      id: "8",
      title: "Integrate Stripe Payment Intents",
      rawDiff: "diff --git a/src/payments/stripe.ts b/src/payments/stripe.ts\nindex 3e4f5g6..7h8i9j0 100644\n--- a/src/payments/stripe.ts\n+++ b/src/payments/stripe.ts\n@@ -1,10 +1,15 @@\n import Stripe from 'stripe';\n \n-const stripe = new Stripe(process.env.STRIPE_KEY);\n+const stripe = new Stripe(process.env.STRIPE_SECRET_KEY, {\n+  apiVersion: '2024-02-01'\n+});\n \n-export async function createCharge(amount: number) {\n-  return stripe.charges.create({ amount, currency: 'usd' });\n+export async function createPaymentIntent(amount: number) {\n+  return stripe.paymentIntents.create({\n+    amount,\n+    currency: 'usd',\n+    automatic_payment_methods: { enabled: true }\n+  });\n }",
      businessSummary: "Migrated to Stripe's latest Payment Intents API to support Strong Customer Authentication (SCA) requirements in Europe and reduce fraudulent transactions. This enables 3D Secure verification for credit cards and improves payment success rates by handling complex authentication flows automatically.",
      author: "Michael Torres",
      date: "2024-03-08",
      status: "completed",
      hasBreakingChanges: true,
      securityImpact: "high",
      category: "feature"
    },
    {
      id: "9",
      title: "Add Real-time Notification System",
      rawDiff: "diff --git a/src/notifications/socket.ts b/src/notifications/socket.ts\nnew file mode 100644\nindex 0000000..4b5c6d7\n--- /dev/null\n+++ b/src/notifications/socket.ts\n@@ -0,0 +1,18 @@\n+import { io } from 'socket.io-client';\n+\n+export const socket = io(process.env.NEXT_PUBLIC_WS_URL);\n+\n+export function subscribeToNotifications(userId: string, callback: (data: any) => void) {\n+  socket.emit('join', userId);\n+  socket.on('notification', callback);\n+}\n+\n+export function unsubscribeFromNotifications(userId: string) {\n+  socket.emit('leave', userId);\n+  socket.off('notification');\n+}",
      businessSummary: "Implemented real-time notifications for order updates and system alerts, eliminating the need for users to refresh pages to see status changes. This improves operational efficiency by instantly notifying warehouse staff of new orders and customers of shipping updates.",
      author: "Lisa Chang",
      date: "2024-03-07",
      status: "completed",
      hasBreakingChanges: false,
      securityImpact: "low",
      category: "feature"
    },
    {
      id: "10",
      title: "Fix Memory Leak in Dashboard Charts",
      rawDiff: "diff --git a/src/components/Chart.tsx b/src/components/Chart.tsx\nindex 2c3d4e5..6f7g8h9 100644\n--- a/src/components/Chart.tsx\n+++ b/src/components/Chart.tsx\n@@ -25,6 +25,12 @@ export function Chart({ data }) {\n     return () => {\n       chart.destroy();\n+      window.removeEventListener('resize', handleResize);\n     };\n   }, [data]);\n \n+  useEffect(() => {\n+    return () => {\n+      clearInterval(intervalRef.current);\n+    };\n+  }, []);\n   return <canvas ref={canvasRef} />;\n }",
      businessSummary: "Resolved a critical memory leak affecting users who keep the analytics dashboard open for extended periods. The fix prevents browser crashes and reduces RAM usage by properly cleaning up chart instances and event listeners when components unmount.",
      author: "Robert Anderson",
      date: "2024-03-06",
      status: "completed",
      hasBreakingChanges: false,
      securityImpact: "none",
      category: "fix"
    },
    {
      id: "11",
      title: "Update Dependencies for Security Patches",
      rawDiff: "diff --git a/package.json b/package.json\nindex 1a2b3c4..5d6e7f8 100644\n--- a/package.json\n+++ b/package.json\n@@ -15,8 +15,8 @@\n   \"dependencies\": {\n-    \"next\": \"14.1.0\",\n-    \"react\": \"^18.2.0\",\n-    \"lodash\": \"4.17.0\"\n+    \"next\": \"14.2.0\",\n+    \"react\": \"^18.2.1\",\n+    \"lodash\": \"4.17.21\"\n   }\n }",
      businessSummary: "Routine maintenance updating core dependencies to patch known security vulnerabilities in the lodash utility library and Next.js framework. These updates protect against prototype pollution attacks and ensure compatibility with the latest browser security standards.",
      author: "Jennifer Walsh",
      date: "2024-03-05",
      status: "completed",
      hasBreakingChanges: false,
      securityImpact: "high",
      category: "security"
    },
    {
      id: "12",
      title: "Implement CSV Export for Reports",
      rawDiff: "diff --git a/src/utils/export.ts b/src/utils/export.ts\nnew file mode 100644\nindex 0000000..9k8l7m6\n--- /dev/null\n+++ b/src/utils/export.ts\n@@ -0,0 +1,15 @@\n+export function exportToCSV(data: any[], filename: string) {\n+  const headers = Object.keys(data[0]).join(',');\n+  const rows = data.map(row => \n+    Object.values(row).map(v => `\"${v}\"`).join(',')\n+  );\n+  const csv = [headers, ...rows].join('\\n');\n+  const blob = new Blob([csv], { type: 'text/csv' });\n+  const url = URL.createObjectURL(blob);\n+  const a = document.createElement('a');\n+  a.href = url;\n+  a.download = filename;\n+  a.click();\n+  URL.revokeObjectURL(url);\n+}",
      businessSummary: "Added functionality allowing managers to export sales and inventory reports directly to CSV format for analysis in Excel or Google Sheets. This eliminates manual data entry for monthly reporting and supports automated workflows via scheduled exports.",
      author: "Thomas Brown",
      date: "2024-03-04",
      status: "completed",
      hasBreakingChanges: false,
      securityImpact: "none",
      category: "feature"
    },
    {
      id: "13",
      title: "Add Rate Limiting to Public API",
      rawDiff: "diff --git a/src/middleware/rateLimit.ts b/src/middleware/rateLimit.ts\nnew file mode 100644\nindex 0000000..3a4b5c6\n--- /dev/null\n+++ b/src/middleware/rateLimit.ts\n@@ -0,0 +1,12 @@\n+import { Ratelimit } from '@upstash/ratelimit';\n+import { Redis } from '@upstash/redis';\n+\n+const ratelimit = new Ratelimit({\n+  redis: Redis.fromEnv(),\n+  limiter: Ratelimit.slidingWindow(10, '1 m')\n+});\n+\n+export async function rateLimitMiddleware(req: Request) {\n+  const { success } = await ratelimit.limit(req.ip);\n+  return success;\n+}",
      businessSummary: "Implemented rate limiting on public API endpoints to prevent abuse and ensure fair usage across all customers. This protects service availability during traffic spikes and prevents competitors from scraping our entire product catalog, while legitimate users experience no impact.",
      author: "Rachel Green",
      date: "2024-03-03",
      status: "completed",
      hasBreakingChanges: false,
      securityImpact: "high",
      category: "security"
    },
    {
      id: "14",
      title: "Refactor Email Service Provider",
      rawDiff: "diff --git a/src/email/service.ts b/src/email/service.ts\nindex 7d8e9f0..1a2b3c4 100644\n--- a/src/email/service.ts\n+++ b/src/email/service.ts\n@@ -1,8 +1,8 @@\n-import { sendgrid } from '@sendgrid/mail';\n+import { resend } from 'resend';\n \n-export async function sendEmail(to: string, template: string) {\n-  return sendgrid.send({\n-    to,\n-    from: 'noreply@company.com',\n-    templateId: template\n+export async function sendEmail(to: string, subject: string, html: string) {\n+  return resend.emails.send({\n+    from: 'DiffDigest <noreply@diffdigest.com>',\n+    to,\n+    subject,\n+    html\n   });\n }",
      businessSummary: "Migrated email delivery infrastructure to a new provider offering better deliverability rates and detailed analytics. This ensures that password reset emails and order confirmations reach customer inboxes instead of spam folders, improving customer satisfaction scores.",
      author: "Chris Martinez",
      date: "2024-03-02",
      status: "completed",
      hasBreakingChanges: true,
      securityImpact: "none",
      category: "refactor"
    },
    {
      id: "15",
      title: "Add Input Validation for User Profiles",
      rawDiff: "diff --git a/src/validation/profile.ts b/src/validation/profile.ts\nindex 2e3f4g5..6h7i8j9 100644\n--- a/src/validation/profile.ts\n+++ b/src/validation/profile.ts\n@@ -5,7 +5,10 @@ export const profileSchema = z.object({\n     .min(2, 'Name must be at least 2 characters')\n     .max(50, 'Name must be less than 50 characters'),\n   email: z.string().email('Invalid email address'),\n-  bio: z.string().optional()\n+  bio: z.string()\n+    .max(500, 'Bio must be less than 500 characters')\n+    .optional(),\n+  website: z.string().url('Invalid URL').optional()\n });",
      businessSummary: "Strengthened data validation for user profile updates to prevent malformed data from corrupting public-facing pages. This ensures that user-generated content displays correctly across all devices and prevents potential XSS attacks through sanitized input handling.",
      author: "Nicole Foster",
      date: "2024-03-01",
      status: "completed",
      hasBreakingChanges: false,
      securityImpact: "high",
      category: "security"
    }
  ])
  const [loading, setLoading] = useState(true)
  const [searchQuery, setSearchQuery] = useState('')
  const [sortBy, setSortBy] = useState('date')
  const [toast, setToast] = useState<{message: string, type: 'success' | 'error'} | null>(null)
  const [darkMode, setDarkMode] = useState(true)
  const [userName, setUserName] = useState('Alex Thompson')
  const [deletingId, setDeletingId] = useState<string | null>(null)
  
  // Form states
  const [diffInput, setDiffInput] = useState('')
  const [commitTitle, setCommitTitle] = useState('')
  const [authorName, setAuthorName] = useState('')
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [isSubmitting, setIsSubmitting] = useState(false)

  // Effects
  useEffect(() => {
    const saved = localStorage.getItem('diffItems')
    if (saved) {
      try {
        setItems(JSON.parse(saved))
      } catch (e) {
        console.error('Failed to parse saved items')
      }
    }
    
    const savedDark = localStorage.getItem('darkMode')
    if (savedDark !== null) {
      setDarkMode(JSON.parse(savedDark))
    }
    
    const savedName = localStorage.getItem('userName')
    if (savedName) setUserName(savedName)
    
    const timer = setTimeout(() => setLoading(false), 600)
    return () => clearTimeout(timer)
  }, [])

  useEffect(() => {
    localStorage.setItem('diffItems', JSON.stringify(items))
  }, [items])

  useEffect(() => {
    localStorage.setItem('darkMode', JSON.stringify(darkMode))
    if (darkMode) {
      document.documentElement.classList.add('dark')
    } else {
      document.documentElement.classList.remove('dark')
    }
  }, [darkMode])

  useEffect(() => {
    localStorage.setItem('userName', userName)
  }, [userName])

  // Handlers
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    const newErrors: Record<string, string> = {}
    if (!diffInput.trim()) newErrors.diff = 'Git diff content is required to generate a summary'
    if (!commitTitle.trim()) newErrors.title = 'Please provide a title for this change'
    if (!authorName.trim()) newErrors.author = 'Author name is required for tracking'
    
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors)
      return
    }
    
    setIsSubmitting(true)
    setLoading(true)
    
    try {
      const systemPrompt = "You are a technical translator for product managers. Analyze this git diff and provide a 2-3 sentence business summary explaining: 1) What changed functionally, 2) The business impact/value, 3) Any action required by users or stakeholders. Use plain English, avoid technical jargon."
      
      const aiSummary = await askAI(diffInput, systemPrompt)
      
      const newItem: DiffItem = {
        id: Date.now().toString(),
        title: commitTitle,
        rawDiff: diffInput,
        businessSummary: aiSummary,
        author: authorName,
        date: new Date().toISOString().split('T')[0],
        status: 'completed',
        hasBreakingChanges: diffInput.includes('BREAKING') || diffInput.includes('breaking'),
        securityImpact: diffInput.includes('security') || diffInput.includes('auth') ? 'high' : 'none',
        category: diffInput.includes('fix') ? 'fix' : diffInput.includes('refactor') ? 'refactor' : 'feature'
      }
      
      setItems([newItem, ...items])
      setDiffInput('')
      setCommitTitle('')
      setAuthorName('')
      setErrors({})
      setToast({message: 'Diff processed and summarized successfully', type: 'success'})
    } catch (error) {
      setToast({message: 'Failed to generate AI summary. Please try again.', type: 'error'})
    } finally {
      setIsSubmitting(false)
      setLoading(false)
    }
  }

  const handleDelete = (id: string) => {
    setDeletingId(id)
    setTimeout(() => {
      setItems(items.filter(i => i.id !== id))
      setDeletingId(null)
      setToast({message: 'Summary removed from dashboard', type: 'success'})
    }, 200)
  }

  const handleRegenerateSummary = async (id: string) => {
    setLoading(true)
    try {
      const item = items.find(i => i.id === id)
      if (!item) return
      
      const systemPrompt = "You are a technical translator for product managers. Analyze this git diff and provide a concise business summary focusing on user impact and value proposition."
      const result = await askAI(item.rawDiff, systemPrompt)
      
      setItems(items.map(i => i.id === id ? {...i, businessSummary: result} : i))
      setToast({message: 'Summary regenerated with updated context', type: 'success'})
    } catch (error) {
      setToast({message: 'Failed to regenerate summary', type: 'error'})
    } finally {
      setLoading(false)
    }
  }

  const handleExportData = () => {
    const dataStr = JSON.stringify(items, null, 2)
    navigator.clipboard.writeText(dataStr)
    setToast({message: 'All data copied to clipboard as JSON', type: 'success'})
  }

  const handleClearSearch = () => {
    setSearchQuery('')
  }

  const handleSortChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    setSortBy(e.target.value)
  }

  // Filter and sort
  const filteredItems = items
    .filter(i => 
      i.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
      i.businessSummary.toLowerCase().includes(searchQuery.toLowerCase()) ||
      i.author.toLowerCase().includes(searchQuery.toLowerCase())
    )
    .sort((a, b) => {
      if (sortBy === 'date') return new Date(b.date).getTime() - new Date(a.date).getTime()
      if (sortBy === 'title') return a.title.localeCompare(b.title)
      if (sortBy === 'author') return a.author.localeCompare(b.author)
      return 0
    })

  // Stats for dashboard
  const totalItems = items.length
  const processedCount = items.filter(i => i.status === 'completed').length
  const breakingCount = items.filter(i => i.hasBreakingChanges).length
  const securityCount = items.filter(i => i.securityImpact !== 'none').length
  const completionRate = totalItems > 0 ? Math.round((processedCount / totalItems) * 100) : 0

  return (
    <div className="min-h-screen bg-bg-base transition-colors duration-150">
      {/* Navbar */}
      <nav className="sticky top-0 z-50 h-12 border-b border-border-default bg-bg-raised">
        <div className="max-w-[1200px] mx-auto px-4 h-full flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 rounded-md bg-accent flex items-center justify-center">
              <FileText className="w-4 h-4 text-white" />
            </div>
            <span className="text-sm font-semibold text-text-primary tracking-tight">DiffDigest</span>
          </div>
          <div className="flex items-center gap-1">
            {[
              { id: 'home', label: 'Home', icon: FileText },
              { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
              { id: 'settings', label: 'Settings', icon: Settings }
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-1.5 px-3 py-1.5 text-[13px] font-medium rounded-md transition-all duration-150 ${
                  activeTab === tab.id 
                    ? 'text-accent bg-accent/10' 
                    : 'text-text-secondary hover:text-text-primary hover:bg-bg-hover'
                }`}
              >
                <tab.icon className="w-4 h-4" />
                {tab.label}
              </button>
            ))}
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="max-w-[1200px] mx-auto px-4 py-8">
        {activeTab === 'home' && (
          <div className="space-y-6 animate-fade-in">
            <div className="mb-8">
              <h1 className="text-2xl font-semibold text-text-primary mb-2">Process Git Diffs</h1>
              <p className="text-text-secondary text-sm max-w-[64ch]">
                Paste your technical git diff below to generate plain English summaries for product managers and stakeholders.
              </p>
            </div>

            <DiffInput 
              diffInput={diffInput}
              setDiffInput={setDiffInput}
              commitTitle={commitTitle}
              setCommitTitle={setCommitTitle}
              authorName={authorName}
              setAuthorName={setAuthorName}
              errors={errors}
              onSubmit={handleSubmit}
              isSubmitting={isSubmitting}
            />
            
            <div className="flex flex-col sm:flex-row gap-4 items-center justify-between pt-4 border-t border-border-default">
              <div className="relative w-full sm:w-80">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-text-tertiary" />
                <Input 
                  placeholder="Search summaries..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-9 w-full"
                />
                {searchQuery && (
                  <button 
                    onClick={handleClearSearch}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-text-tertiary hover:text-text-primary text-xs"
                  >
                    Clear
                  </button>
                )}
              </div>
              <div className="flex items-center gap-3">
                <span className="text-xs text-text-secondary">Sort by:</span>
                <select 
                  value={sortBy} 
                  onChange={handleSortChange}
                  className="h-8 px-3 rounded-md border border-border-default bg-bg-raised text-text-primary text-xs font-medium focus:border-accent focus:ring-1 focus:ring-accent/20 outline-none transition-colors"
                >
                  <option value="date">Date (Newest)</option>
                  <option value="title">Title (A-Z)</option>
                  <option value="author">Author</option>
                </select>
              </div>
            </div>

            {loading ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {[...Array(6)].map((_, i) => <Skeleton key={i} />)}
              </div>
            ) : filteredItems.length === 0 ? (
              <div className="text-center py-16 space-y-4 border border-dashed border-border-default rounded-lg bg-bg-raised/50">
                <div className="w-12 h-12 rounded-full bg-bg-hover flex items-center justify-center mx-auto">
                  <FileText className="w-6 h-6 text-text-tertiary" />
                </div>
                <div>
                  <h3 className="text-sm font-medium text-text-primary mb-1">
                    {searchQuery ? 'No matching summaries found' : 'No diffs processed yet'}
                  </h3>
                  <p className="text-xs text-text-secondary max-w-md mx-auto">
                    {searchQuery 
                      ? 'Try adjusting your search terms or clear the filter to see all summaries.' 
                      : 'Paste your first git diff above to generate a business-friendly summary for your stakeholders.'}
                  </p>
                </div>
                {!searchQuery && (
                  <Button onClick={() => document.getElementById('diff-textarea')?.focus()}>
                    Add your first diff
                  </Button>
                )}
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredItems.map((item, index) => (
                  <div 
                    key={item.id} 
                    className={`transition-all duration-200 ${deletingId === item.id ? 'opacity-0 scale-95' : 'opacity-100 scale-100'}`}
                    style={{ animationDelay: `${index * 50}ms` }}
                  >
                    <SummaryCard 
                      item={item} 
                      onDelete={() => handleDelete(item.id)}
                      onRegenerate={() => handleRegenerateSummary(item.id)}
                    />
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {activeTab === 'dashboard' && (
          <div className="space-y-6 animate-fade-in">
            <div className="mb-6">
              <h1 className="text-2xl font-semibold text-text-primary mb-2">Analytics Overview</h1>
              <p className="text-text-secondary text-sm">Track processing metrics and identify critical changes.</p>
            </div>
            
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
              <Card className="p-4 border-l-2 border-l-accent">
                <div className="text-2xl font-semibold text-text-primary tabular-nums">{totalItems}</div>
                <div className="text-xs text-text-secondary mt-1">Total Diffs</div>
              </Card>
              <Card className="p-4 border-l-2 border-l-semantic-success">
                <div className="text-2xl font-semibold text-accent tabular-nums">{completionRate}%</div>
                <div className="text-xs text-text-secondary mt-1">Processed Rate</div>
              </Card>
              <Card className="p-4 border-l-2 border-l-semantic-error">
                <div className="text-2xl font-semibold text-semantic-error tabular-nums">{breakingCount}</div>
                <div className="text-xs text-text-secondary mt-1">Breaking Changes</div>
              </Card>
              <Card className="p-4 border-l-2 border-l-semantic-warning">
                <div className="text-2xl font-semibold text-semantic-warning tabular-nums">{securityCount}</div>
                <div className="text-xs text-text-secondary mt-1">Security Flags</div>
              </Card>
            </div>
            
            <Card className="p-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-sm font-semibold text-text-primary">Recent Activity</h3>
                <span className="text-xs text-text-tertiary">Last 5 items</span>
              </div>
              <div className="space-y-2">
                {items.slice(0, 5).map((item, idx) => (
                  <div key={item.id} className="flex items-center justify-between py-3 border-b border-border-default last:border-0 hover:bg-bg-hover px-2 -mx-2 rounded-md transition-colors">
                    <div className="flex items-center gap-3">
                      <span className="text-xs text-text-tertiary tabular-nums w-6">{idx + 1}</span>
                      <div>
                        <div className="text-sm font-medium text-text-primary">{item.title}</div>
                        <div className="text-xs text-text-secondary">{item.author} • {item.date}</div>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      {item.hasBreakingChanges && (
                        <span className="text-[10px] px-2 py-0.5 rounded-full bg-semantic-error/10 text-semantic-error font-medium">
                          Breaking
                        </span>
                      )}
                      {item.securityImpact !== 'none' && (
                        <span className="text-[10px] px-2 py-0.5 rounded-full bg-semantic-warning/10 text-semantic-warning font-medium">
                          Security
                        </span>
                      )}
                      <span className={`text-[10px] px-2 py-0.5 rounded-full font-medium ${
                        item.status === 'completed' 
                          ? 'bg-semantic-success/10 text-semantic-success' 
                          : 'bg-text-tertiary/10 text-text-tertiary'
                      }`}>
                        {item.status}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </Card>
          </div>
        )}

        {activeTab === 'settings' && (
          <div className="max-w-2xl mx-auto space-y-6 animate-fade-in">
            <div className="mb-6">
              <h1 className="text-2xl font-semibold text-text-primary mb-2">Settings</h1>
              <p className="text-text-secondary text-sm">Manage your preferences and account details.</p>
            </div>

            <Card className="p-6 space-y-6">
              <div>
                <h3 className="text-sm font-semibold text-text-primary mb-4">Appearance</h3>
                <div className="flex items-center justify-between py-2">
                  <div>
                    <div className="text-sm font-medium text-text-primary">Dark Mode</div>
                    <div className="text-xs text-text-secondary">Toggle between dark and light theme</div>
                  </div>
                  <Button 
                    variant={darkMode ? 'primary' : 'secondary'} 
                    onClick={() => setDarkMode(!darkMode)}
                    className="h-8 text-xs"
                  >
                    {darkMode ? 'Enabled' : 'Disabled'}
                  </Button>
                </div>
              </div>
            </Card>

            <Card className="p-6 space-y-6">
              <div>
                <h3 className="text-sm font-semibold text-text-primary mb-4">Profile</h3>
                <div className="space-y-3">
                  <label className="text-xs font-medium text-text-primary uppercase tracking-wide">Display Name</label>
                  <Input 
                    value={userName} 
                    onChange={(e) => setUserName(e.target.value)}
                    placeholder="e.g., Alex Thompson"
                    className="max-w-sm"
                  />
                  <p className="text-xs text-text-secondary">This name will appear on generated summaries and exports.</p>
                </div>
              </div>
            </Card>

            <Card className="p-6 space-y-6">
              <div>
                <h3 className="text-sm font-semibold text-text-primary mb-4">Data Management</h3>
                <div className="flex items-center justify-between py-2">
                  <div>
                    <div className="text-sm font-medium text-text-primary">Export All Data</div>
                    <div className="text-xs text-text-secondary">Copy all summaries to clipboard as JSON</div>
                  </div>
                  <Button 
                    onClick={handleExportData}
                    variant="secondary"
                    className="h-8 text-xs flex items-center gap-2"
                  >
                    <Download className="w-3.5 h-3.5" />
                    Export
                  </Button>
                </div>
              </div>
            </Card>
          </div>
        )}
      </main>

      {/* Toast */}
      {toast && (
        <Toast 
          message={toast.message} 
          type={toast.type} 
          onClose={() => setToast(null)} 
        />
      )}
    </div>
  )
}
}}
