'use client'

import { useState } from 'react'
import { ChevronDown, Zap, Lightbulb } from 'lucide-react'

interface Section {
  section: string
  status: 'roasted' | 'good'
  roast?: string
  improvement: string
  severity?: 'minor' | 'major'
}

interface SectionRoastProps {
  section: Section
}

export default function SectionRoast({ section }: SectionRoastProps) {
  const [isOpen, setIsOpen] = useState(false)

  const severityColor = section.severity === 'major' ? 'bg-warning/10 border-warning/30' : 'bg-warning/5 border-warning/20'
  const severityBadge = section.severity === 'major' ? 'Major Issue' : 'Minor Issue'

  return (
    <button
      onClick={() => setIsOpen(!isOpen)}
      className={`w-full text-left transition-all rounded-xl border overflow-hidden ${
        isOpen
          ? `${severityColor} p-6 sm:p-8`
          : `border-border hover:border-warning/30 p-4 sm:p-6 hover:bg-accent/30`
      }`}
    >
      <div className="flex gap-4 items-start">
        <div className="flex-1">
          <div className="flex flex-col sm:flex-row gap-2 sm:gap-3 items-start sm:items-center mb-2">
            <h4 className="text-lg font-bold text-foreground">{section.section}</h4>
            {section.severity && (
              <span
                className={`text-xs font-semibold px-2 py-1 rounded ${
                  section.severity === 'major'
                    ? 'bg-warning text-warning-foreground'
                    : 'bg-warning/50 text-warning-foreground'
                }`}
              >
                {severityBadge}
              </span>
            )}
          </div>
          {!isOpen && section.roast && (
            <p className="text-sm text-muted-foreground line-clamp-2">{section.roast}</p>
          )}
        </div>
        <ChevronDown
          className={`w-5 h-5 text-muted-foreground flex-shrink-0 transition-transform ${
            isOpen ? 'rotate-180' : ''
          }`}
        />
      </div>

      {isOpen && (
        <div className="mt-6 pt-6 border-t border-warning/20 space-y-6">
          {/* The Roast */}
          {section.roast && (
            <div>
              <div className="flex gap-2 items-center mb-3">
                <Zap className="w-5 h-5 text-warning" />
                <h5 className="font-bold text-foreground">The Roast</h5>
              </div>
              <p className="text-foreground leading-relaxed text-base italic">
                "{section.roast}"
              </p>
            </div>
          )}

          {/* The Fix */}
          {section.improvement && (
            <div>
              <div className="flex gap-2 items-center mb-3">
                <Lightbulb className="w-5 h-5 text-primary" />
                <h5 className="font-bold text-foreground">How to Fix It</h5>
              </div>
              <p className="text-foreground leading-relaxed text-base">{section.improvement}</p>
            </div>
          )}
        </div>
      )}
    </button>
  )
}
