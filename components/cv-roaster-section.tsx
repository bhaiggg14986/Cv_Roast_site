'use client'

import { useEffect, useState } from 'react'
import { Loader2, Upload } from 'lucide-react'
import { Button } from '@/components/ui/button'

type ReviewState = {
  resultText: string
}

const STORAGE_KEYS = {
  cvText: 'cvRoaster.cvText',
  resultText: 'cvRoaster.resultText',
  pdfBase64: 'cvRoaster.pdfBase64',
}

export default function CvRoasterSection() {
  const [cvText, setCvText] = useState('')
  const [review, setReview] = useState<ReviewState | null>(null)
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    const savedCv = typeof window !== 'undefined' ? localStorage.getItem(STORAGE_KEYS.cvText) : null
    const savedResult =
      typeof window !== 'undefined' ? localStorage.getItem(STORAGE_KEYS.resultText) : null

    if (savedCv) setCvText(savedCv)
    if (savedResult) setReview({ resultText: savedResult })
  }, [])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError(null)

    if (!cvText.trim()) {
      setError('Please paste or upload your CV text first.')
      return
    }

    try {
      setIsLoading(true)

      if (typeof window !== 'undefined') {
        localStorage.setItem(STORAGE_KEYS.cvText, cvText)
      }

      const res = await fetch('/api/cv-review', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ cvText }),
      })

      if (!res.ok) {
        throw new Error('Failed to get review. Please try again.')
      }

      const data = (await res.json()) as { resultText: string }

      setReview({ resultText: data.resultText })

      if (typeof window !== 'undefined') {
        localStorage.setItem(STORAGE_KEYS.resultText, data.resultText)
      }
    } catch (err: any) {
      setError(err.message || 'Something went wrong. Please try again.')
    } finally {
      setIsLoading(false)
    }
  }

  const handleFileUpload = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0]
    if (!file) return

    setError(null)

    // PDF upload: read as base64, save to localStorage, send to extractor
    if (file.type === 'application/pdf' || file.name.toLowerCase().endsWith('.pdf')) {
      const reader = new FileReader()
      reader.onload = async () => {
        const result = reader.result
        if (typeof result !== 'string') {
          setError('Could not read PDF file.')
          return
        }

        if (typeof window !== 'undefined') {
          localStorage.setItem(STORAGE_KEYS.pdfBase64, result)
        }

        try {
          const res = await fetch('/api/cv-extract', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ pdfBase64: result }),
          })

          const data = (await res.json()) as { text?: string; error?: string }

          if (!res.ok || data.error) {
            throw new Error(
              data.error || 'Could not extract text from this PDF. Try a simpler file.',
            )
          }

          const text = data.text ?? ''
          setCvText(text)
          if (typeof window !== 'undefined') {
            localStorage.setItem(STORAGE_KEYS.cvText, text)
          }
        } catch (err: any) {
          setError(
            err.message ||
              'Failed to read PDF. Please try exporting your CV as plain text and uploading that.',
          )
        }
      }
      reader.onerror = () => {
        setError('Could not read PDF file. Please try again.')
      }
      reader.readAsDataURL(file)
      return
    }

    // Fallback: plain text file
    if (!file.type.startsWith('text/')) {
      setError('Please upload a PDF or plain text (.txt) CV.')
      event.target.value = ''
      return
    }

    const reader = new FileReader()
    reader.onload = () => {
      const text = typeof reader.result === 'string' ? reader.result : ''
      setCvText(text)
      if (typeof window !== 'undefined') {
        localStorage.setItem(STORAGE_KEYS.cvText, text)
      }
    }
    reader.onerror = () => {
      setError('Could not read file. Please try again.')
    }
    reader.readAsText(file)
  }

  return (
    <section className="py-16 md:py-24 px-4 bg-gradient-to-b from-background via-secondary/5 to-background">
      <div className="container mx-auto max-w-5xl space-y-10">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4">
          <div>
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-2">
              Roast My CV
            </h2>
            <p className="text-muted-foreground max-w-2xl">
              Upload or paste your CV and get a witty, constructive review with score and
              improvement suggestions. Everything stays in your browser (localStorage).
            </p>
          </div>
        </div>

        <div className="grid lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] gap-8">
          {/* Input card */}
          <div className="rounded-xl border border-border bg-card/80 backdrop-blur p-6 md:p-8 shadow-sm">
            <form className="space-y-6" onSubmit={handleSubmit}>
              <div className="space-y-2">
                <label htmlFor="cvText" className="block text-sm font-medium">
                  CV Text
                </label>
                <textarea
                  id="cvText"
                  value={cvText}
                  onChange={(e) => setCvText(e.target.value)}
                  placeholder="Paste your CV text here..."
                  rows={12}
                  className="w-full px-4 py-3 rounded-lg border border-border bg-background focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary text-sm md:text-base resize-vertical"
                />
                <p className="text-xs text-muted-foreground">
                  Tip: Export your CV as text or copy from your editor and paste here.
                </p>
              </div>

              <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3 justify-between">
                <div className="flex items-center gap-3">
                  <label className="inline-flex items-center gap-2 text-sm cursor-pointer">
                    <input
                      type="file"
                      accept=".pdf,.txt,application/pdf,text/plain"
                      className="hidden"
                      onChange={handleFileUpload}
                    />
                    <span className="inline-flex items-center gap-2 rounded-md border border-dashed border-border px-3 py-1.5 text-xs text-muted-foreground hover:border-primary/60 hover:text-primary transition-colors">
                      <Upload className="h-3.5 w-3.5" />
                      Upload PDF / .txt
                    </span>
                  </label>
                  <span className="text-xs text-muted-foreground hidden sm:inline">
                    Upload is optional — paste works great too.
                  </span>
                </div>

                <Button
                  type="submit"
                  className="w-full sm:w-auto"
                  disabled={isLoading}
                >
                  {isLoading ? (
                    <>
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                      Roasting your CV...
                    </>
                  ) : (
                    'Roast & Score My CV'
                  )}
                </Button>
              </div>

              {error && (
                <p className="text-sm text-red-500 bg-red-500/5 border border-red-500/30 rounded-md px-3 py-2">
                  {error}
                </p>
              )}
            </form>
          </div>

          {/* Result card */}
          <div className="rounded-xl border border-border bg-card/80 backdrop-blur p-6 md:p-8 shadow-sm flex flex-col">
            <h3 className="text-lg font-semibold mb-3">AI Review</h3>
            <p className="text-sm text-muted-foreground mb-4">
              You&apos;ll get:
              <span className="ml-1 font-medium text-foreground">
                Roast + Score + Suggestions
              </span>
              . Saved locally so you can tweak and re-run.
            </p>

            <div className="relative flex-1 rounded-lg border border-dashed border-border bg-background/60 p-4 md:p-5 overflow-auto">
              {isLoading && !review && (
                <div className="flex h-full items-center justify-center text-sm text-muted-foreground">
                  Thinking of creative ways to roast your CV...
                </div>
              )}
              {!isLoading && !review && (
                <div className="flex h-full items-center justify-center text-sm text-muted-foreground text-center">
                  Run a review to see a witty roast, score (1–10), and 3–5 improvement
                  suggestions here.
                </div>
              )}
              {review && (
                <pre className="whitespace-pre-wrap text-sm leading-relaxed text-foreground font-mono">
                  {review.resultText}
                </pre>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

