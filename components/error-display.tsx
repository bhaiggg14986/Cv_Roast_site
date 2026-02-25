'use client'

import { AlertCircle } from 'lucide-react'

interface ErrorDisplayProps {
  title?: string
  message: string
  onDismiss?: () => void
}

export default function ErrorDisplay({ 
  title = 'Something went wrong', 
  message, 
  onDismiss 
}: ErrorDisplayProps) {
  return (
    <div className="w-full max-w-md mx-auto p-4 bg-destructive/10 border border-destructive/20 rounded-lg">
      <div className="flex gap-3">
        <div className="flex-shrink-0">
          <AlertCircle className="w-5 h-5 text-destructive mt-0.5" />
        </div>
        <div className="flex-1">
          <h3 className="font-semibold text-destructive mb-1">{title}</h3>
          <p className="text-sm text-destructive/80 mb-3">{message}</p>
          {onDismiss && (
            <button
              onClick={onDismiss}
              className="text-sm text-destructive hover:text-destructive/80 font-medium transition-colors"
            >
              Try Again
            </button>
          )}
        </div>
      </div>
    </div>
  )
}
