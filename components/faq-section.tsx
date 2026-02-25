'use client'

import { ChevronDown } from 'lucide-react'
import { useState } from 'react'

interface FAQItem {
  question: string
  answer: string
}

const faqItems: FAQItem[] = [
  {
    question: 'What file formats do you support?',
    answer: 'We support PDF and DOCX files up to 10MB in size. If your CV is larger, consider splitting it or removing images.',
  },
  {
    question: 'Is my CV data stored or logged?',
    answer: 'No. Your CV is processed temporarily for analysis and deleted immediately after. We do not store, log, or retain any of your CV content.',
  },
  {
    question: 'Will you roast my entire CV?',
    answer: 'No, we only provide constructive feedback for sections with actual issues like typos, unclear statements, or formatting problems. Well-written sections are left untouched.',
  },
  {
    question: 'Can I download an improved version?',
    answer: 'Yes! After analysis, you can download an improved version of your CV with all suggested improvements applied.',
  },
  {
    question: 'How does the AI determine what to roast?',
    answer: 'We use GPT-4 to analyze your CV for common mistakes, generic statements, inconsistencies, and weak phrasing. The feedback is designed to be witty yet constructive.',
  },
]

export default function FAQSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(null)

  return (
    <section className="py-28 px-4 sm:px-8 bg-card/40">
      <div className="container mx-auto max-w-4xl">
        <div className="mb-16 text-center">
          <h2 className="text-5xl sm:text-6xl font-bold tracking-tight mb-6">Common Questions</h2>
          <p className="text-xl text-muted-foreground">Quick answers to help you get started</p>
        </div>

        <div className="space-y-3">
          {faqItems.map((item, index) => (
            <div
              key={index}
              className="border border-border/30 rounded-2xl overflow-hidden hover:border-primary/40 transition-all duration-300 hover:shadow-lg"
            >
              <button
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
                className="w-full px-8 py-6 flex items-center justify-between hover:bg-primary/3 transition-colors"
              >
                <h3 className="font-bold text-foreground text-left text-lg">{item.question}</h3>
                <ChevronDown
                  className={`w-6 h-6 text-primary flex-shrink-0 transition-transform duration-300 ${
                    openIndex === index ? 'rotate-180' : ''
                  }`}
                />
              </button>

              {openIndex === index && (
                <div className="px-8 py-6 bg-primary/4 border-t border-border/30">
                  <p className="text-muted-foreground leading-relaxed text-lg">{item.answer}</p>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
