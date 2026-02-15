import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'DiffDigest - AI Git Diff Summarizer',
  description: 'Convert technical git diffs into plain English business summaries',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className="dark">
      <body className="min-h-screen antialiased">
        {children}
      </body>
    </html>
  )
}