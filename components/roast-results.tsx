'use client'

import { useState } from 'react'
import { AlertCircle, CheckCircle, Download, RotateCcw, Lightbulb } from 'lucide-react'
import SectionRoast from './section-roast'
import OverallScore from './overall-score'

interface Section {
  section: string
  status: 'roasted' | 'good'
  roast?: string
  improvement: string
  severity?: 'minor' | 'major'
}

interface RoastData {
  sections: Section[]
  overallScore: number
  keyStrengths: string[]
  topImprovements: string[]
}

interface RoastResultsProps {
  data: RoastData
  fileName: string
  onReset: () => void
}

export default function RoastResults({ data, fileName, onReset }: RoastResultsProps) {
  const [downloadingImproved, setDownloadingImproved] = useState(false)

  const roastedSections = data.sections.filter(s => s.status === 'roasted')
  const goodSections = data.sections.filter(s => s.status === 'good')

  const handleDownloadImproved = async () => {
    setDownloadingImproved(true)
    try {
      const response = await fetch('/api/generate-improved-cv', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          fileName,
          roastData: data,
        }),
      })

      if (!response.ok) {
        throw new Error('Failed to generate improved CV')
      }

      const blob = await response.blob()
      const url = window.URL.createObjectURL(blob)
      const a = document.createElement('a')
      a.href = url
      a.download = `${fileName.split('.')[0]}_improved.pdf`
      a.click()
      window.URL.revokeObjectURL(url)
    } catch (error) {
      console.error('Download error:', error)
      alert('Failed to download improved CV')
    } finally {
      setDownloadingImproved(false)
    }
  }

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between">
        <div>
          <h2 className="text-3xl font-bold text-foreground">Your CV Roast</h2>
          <p className="text-muted-foreground mt-1">{fileName}</p>
        </div>
        <button
          onClick={onReset}
          className="flex items-center gap-2 px-4 py-2 text-muted-foreground hover:text-foreground hover:bg-accent rounded-lg transition-colors"
        >
          <RotateCcw className="w-4 h-4" />
          <span className="text-sm font-medium">Upload Another</span>
        </button>
      </div>

      {/* Overall Score */}
      <OverallScore score={data.overallScore} />

      {/* Key Strengths */}
      {data.keyStrengths && data.keyStrengths.length > 0 && (
        <div className="bg-gradient-to-br from-success/10 to-success/5 border border-success/20 rounded-2xl p-6 sm:p-8">
          <div className="flex gap-3 mb-4">
            <CheckCircle className="w-6 h-6 text-success flex-shrink-0 mt-0.5" />
            <h3 className="text-xl font-bold text-foreground">What You Nailed</h3>
          </div>
          <ul className="space-y-2 ml-9">
            {data.keyStrengths.map((strength, i) => (
              <li key={i} className="text-foreground text-base leading-relaxed">
                ✓ {strength}
              </li>
            ))}
          </ul>
        </div>
      )}

      {/* Roasted Sections */}
      {roastedSections.length > 0 && (
        <div>
          <div className="flex gap-3 items-center mb-6">
            <AlertCircle className="w-6 h-6 text-warning" />
            <h3 className="text-xl font-bold text-foreground">
              Areas for Improvement ({roastedSections.length})
            </h3>
          </div>
          <div className="space-y-4">
            {roastedSections.map((section, index) => (
              <SectionRoast key={index} section={section} />
            ))}
          </div>
        </div>
      )}

      {/* Good Sections */}
      {goodSections.length > 0 && roastedSections.length > 0 && (
        <div>
          <div className="flex gap-3 items-center mb-6">
            <CheckCircle className="w-6 h-6 text-success" />
            <h3 className="text-xl font-bold text-foreground">
              Well Done ({goodSections.length})
            </h3>
          </div>
          <div className="space-y-3">
            {goodSections.map((section, index) => (
              <div
                key={index}
                className="flex gap-3 p-4 rounded-lg bg-success/5 border border-success/20"
              >
                <CheckCircle className="w-5 h-5 text-success flex-shrink-0 mt-0.5" />
                <div>
                  <p className="font-semibold text-foreground">{section.section}</p>
                  <p className="text-sm text-success text-base">Looking sharp! No improvements needed.</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Top Improvements */}
      {data.topImprovements && data.topImprovements.length > 0 && (
        <div className="bg-gradient-to-br from-primary/10 to-secondary/10 border border-primary/20 rounded-2xl p-6 sm:p-8">
          <div className="flex gap-3 mb-4">
            <Lightbulb className="w-6 h-6 text-primary flex-shrink-0 mt-0.5" />
            <h3 className="text-xl font-bold text-foreground">Top Priorities</h3>
          </div>
          <ul className="space-y-2 ml-9">
            {data.topImprovements.map((improvement, i) => (
              <li key={i} className="text-foreground text-base leading-relaxed">
                {i + 1}. {improvement}
              </li>
            ))}
          </ul>
        </div>
      )}

      {/* Download Button */}
      <div className="flex gap-4">
        <button
          onClick={handleDownloadImproved}
          disabled={downloadingImproved}
          className="flex-1 sm:flex-auto flex items-center justify-center gap-2 px-6 py-3 bg-gradient-to-r from-primary to-secondary text-primary-foreground font-semibold rounded-lg hover:shadow-lg hover:shadow-primary/25 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {downloadingImproved ? (
            <>
              <div className="w-4 h-4 border-2 border-primary-foreground/30 border-t-primary-foreground rounded-full animate-spin" />
              Generating...
            </>
          ) : (
            <>
              <Download className="w-4 h-4" />
              Download Improved CV
            </>
          )}
        </button>
      </div>
    </div>
  )
}
