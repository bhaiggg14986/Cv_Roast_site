'use client'

import { Loader2 } from 'lucide-react'

interface ProgressIndicatorProps {
  status: 'uploading' | 'analyzing' | 'generating' | 'complete'
  progress?: number
}

export default function ProgressIndicator({ status, progress = 0 }: ProgressIndicatorProps) {
  const getStatusText = () => {
    switch (status) {
      case 'uploading':
        return 'Uploading your CV...'
      case 'analyzing':
        return 'Analyzing your CV with AI...'
      case 'generating':
        return 'Generating improved version...'
      case 'complete':
        return 'Analysis complete!'
      default:
        return 'Processing...'
    }
  }

  if (status === 'complete') {
    return null
  }

  return (
    <div className="flex flex-col items-center justify-center py-12 px-4">
      <div className="flex items-center justify-center mb-4">
        <Loader2 className="w-8 h-8 text-primary animate-spin" />
      </div>
      <p className="text-lg font-medium text-foreground text-center">{getStatusText()}</p>
      {progress > 0 && progress < 100 && (
        <div className="w-full max-w-xs mt-4 bg-muted rounded-full overflow-hidden">
          <div
            className="bg-gradient-to-r from-primary to-secondary h-2 transition-all duration-300 ease-out"
            style={{ width: `${progress}%` }}
          />
        </div>
      )}
    </div>
  )
}
