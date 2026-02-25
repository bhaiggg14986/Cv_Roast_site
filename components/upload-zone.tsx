'use client'

import { useState } from 'react'
import { Upload, FileCheck, AlertCircle } from 'lucide-react'
import { validateFile, formatFileSize } from '@/lib/file-utils'

interface UploadZoneProps {
  onUploadStart: () => void
  onUploadComplete: (data: any) => void
  setFileName: (name: string) => void
}

export default function UploadZone({ onUploadStart, onUploadComplete, setFileName }: UploadZoneProps) {
  const [isDragging, setIsDragging] = useState(false)
  const [isUploading, setIsUploading] = useState(false)
  const [error, setError] = useState('')
  const [uploadProgress, setUploadProgress] = useState(0)

  const handleFile = async (file: File) => {
    const validation = validateFile(file)
    if (!validation.valid) {
      setError(validation.error || 'Invalid file')
      return
    }

    setError('')
    setFileName(file.name)
    setIsUploading(true)
    onUploadStart()

    const formData = new FormData()
    formData.append('file', file)

    try {
      setUploadProgress(30)

      const uploadResponse = await fetch('/api/upload', {
        method: 'POST',
        body: formData,
      })

      if (!uploadResponse.ok) {
        const errorData = await uploadResponse.json()
        throw new Error(errorData.error || 'Upload failed')
      }

      setUploadProgress(60)

      const { filePath } = await uploadResponse.json()

      // Analyze the CV
      const analyzeResponse = await fetch('/api/analyze', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ filePath }),
      })

      if (!analyzeResponse.ok) {
        let errorMessage = 'Analysis failed'
        try {
          const errorData = await analyzeResponse.json()
          errorMessage = errorData.error || errorMessage
        } catch (e) {
          // If response isn't JSON, use status text
          if (analyzeResponse.status === 401) {
            errorMessage = 'API authentication failed. Please ensure OpenAI API key is set.'
          } else if (analyzeResponse.status === 429) {
            errorMessage = 'Rate limit exceeded. Please try again in a moment.'
          } else if (analyzeResponse.status === 500) {
            errorMessage = 'Server error. Please try a smaller or simpler CV file.'
          }
        }
        throw new Error(errorMessage)
      }

      setUploadProgress(100)

      const roastData = await analyzeResponse.json()
      
      if (!roastData || !roastData.sections) {
        throw new Error('Invalid response format from analysis')
      }

      onUploadComplete(roastData)
    } catch (err) {
      const errorMsg = err instanceof Error ? err.message : 'Something went wrong'
      setError(errorMsg)
      setIsUploading(false)
      setUploadProgress(0)
    }
  }

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault()
    setIsDragging(true)
  }

  const handleDragLeave = () => {
    setIsDragging(false)
  }

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault()
    setIsDragging(false)

    const files = e.dataTransfer.files
    if (files.length > 0) {
      handleFile(files[0])
    }
  }

  const handleFileInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.currentTarget.files
    if (files && files.length > 0) {
      handleFile(files[0])
    }
  }

  return (
    <div className="py-24 px-4 sm:px-8">
      <div className="max-w-4xl mx-auto">
        {/* Upload Area */}
        <div
          onDragOver={handleDragOver}
          onDragLeave={handleDragLeave}
          onDrop={handleDrop}
          className={`relative rounded-3xl p-16 sm:p-24 transition-all duration-300 cursor-pointer group border-2 border-dashed ${
            isDragging
              ? 'border-primary/80 bg-primary/12 shadow-2xl scale-105'
              : 'border-border/40 hover:border-primary/50 hover:bg-primary/5'
          } ${isUploading ? 'opacity-50 cursor-not-allowed' : ''}`}
        >
          <input
            type="file"
            id="file-input"
            onChange={handleFileInput}
            accept=".pdf,.docx"
            disabled={isUploading}
            className="hidden"
          />

          <label htmlFor="file-input" className="flex flex-col items-center justify-center gap-8 cursor-pointer">
            <div className={`w-24 h-24 rounded-2xl flex items-center justify-center transition-all duration-300 ${
              isDragging
                ? 'bg-primary/40 scale-125'
                : 'bg-gradient-to-br from-primary/25 to-secondary/15 group-hover:from-primary/35'
            }`}>
              <Upload className={`transition-all duration-300 ${isDragging ? 'w-12 h-12 text-primary scale-150' : 'w-12 h-12 text-primary'}`} strokeWidth={1.5} />
            </div>

            <div className="text-center space-y-3">
              <h2 className="text-5xl sm:text-6xl font-bold tracking-tight text-foreground leading-tight">
                Upload Your CV
              </h2>
              <p className="text-lg text-muted-foreground font-medium">
                Drop files here or click to browse
              </p>
            </div>
          </label>

          {/* Loading Bar */}
          {isUploading && (
            <div className="absolute inset-0 rounded-3xl flex items-center justify-center bg-card/60 backdrop-blur-sm">
              <div className="w-full max-w-xs px-8">
                <div className="h-2 bg-border/40 rounded-full overflow-hidden mb-4">
                  <div
                    className="h-full bg-gradient-to-r from-primary via-secondary to-primary transition-all duration-500"
                    style={{ width: `${uploadProgress}%` }}
                  />
                </div>
                <p className="text-sm text-muted-foreground text-center font-medium">
                  {uploadProgress}% • Analyzing with AI...
                </p>
              </div>
            </div>
          )}
        </div>

        {/* Error Message */}
        {error && (
          <div className="mt-8 flex gap-3 p-6 bg-destructive/10 border border-destructive/30 rounded-2xl">
            <AlertCircle className="w-6 h-6 text-destructive flex-shrink-0 mt-0.5" />
            <p className="text-destructive text-sm font-semibold">{error}</p>
          </div>
        )}

        {/* Features Grid */}
        <div className="mt-16 grid grid-cols-1 sm:grid-cols-3 gap-6">
          <div className="p-6 rounded-2xl bg-card border border-border/40 hover:border-primary/50 hover:shadow-lg transition-all">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-10 h-10 rounded-lg bg-primary/15 flex items-center justify-center">
                <FileCheck className="w-5 h-5 text-primary" />
              </div>
              <p className="font-bold text-foreground">PDF & DOCX</p>
            </div>
            <p className="text-sm text-muted-foreground">Supports all common formats</p>
          </div>
          <div className="p-6 rounded-2xl bg-card border border-border/40 hover:border-primary/50 hover:shadow-lg transition-all">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-10 h-10 rounded-lg bg-primary/15 flex items-center justify-center">
                <FileCheck className="w-5 h-5 text-primary" />
              </div>
              <p className="font-bold text-foreground">Up to 10MB</p>
            </div>
            <p className="text-sm text-muted-foreground">Large files supported</p>
          </div>
          <div className="p-6 rounded-2xl bg-card border border-border/40 hover:border-primary/50 hover:shadow-lg transition-all">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-10 h-10 rounded-lg bg-primary/15 flex items-center justify-center">
                <FileCheck className="w-5 h-5 text-primary" />
              </div>
              <p className="font-bold text-foreground">Instant Analysis</p>
            </div>
            <p className="text-sm text-muted-foreground">AI-powered feedback</p>
          </div>
        </div>
      </div>
    </div>
  )
}
