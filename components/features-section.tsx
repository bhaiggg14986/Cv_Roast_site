'use client'

import { Sparkles, Shield, Zap, Download } from 'lucide-react'

export default function FeaturesSection() {
  const features = [
    {
      icon: Sparkles,
      title: 'AI-Powered Analysis',
      description: 'Uses GPT-4 to analyze your CV for typos, weak statements, and inconsistencies with witty feedback',
    },
    {
      icon: Shield,
      title: 'Only Roasts Issues',
      description: 'Good sections remain untouched. Only problematic areas get constructive, humorous feedback',
    },
    {
      icon: Zap,
      title: 'Instant Feedback',
      description: 'Get comprehensive CV analysis in seconds with actionable suggestions',
    },
    {
      icon: Download,
      title: 'Improved Version',
      description: 'Download an enhanced version of your CV with all suggested improvements applied',
    },
  ]

  return (
    <section className="py-28 px-4 sm:px-8 bg-gradient-to-b from-transparent via-primary/3 to-transparent">
      <div className="container mx-auto max-w-7xl">
        <div className="mb-20 text-center max-w-3xl mx-auto">
          <h2 className="text-5xl sm:text-6xl font-bold tracking-tight mb-6 text-foreground">
            Powerful Features
          </h2>
          <p className="text-xl text-muted-foreground">
            Get AI-powered insights that transform your CV into a winning document
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {features.map((feature, index) => {
            const Icon = feature.icon
            return (
              <div
                key={index}
                className="group relative p-10 rounded-3xl bg-card border border-border/30 hover:border-primary/40 hover:shadow-2xl transition-all duration-500 hover:-translate-y-2"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-primary/8 to-secondary/8 rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                <div className="relative z-10">
                  <div className="flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-br from-primary/30 to-secondary/20 group-hover:from-primary/50 group-hover:to-secondary/40 mb-6 transition-all duration-300 shadow-md">
                    <Icon className="w-8 h-8 text-primary" />
                  </div>
                  <h3 className="text-2xl font-bold text-foreground mb-3">{feature.title}</h3>
                  <p className="text-muted-foreground leading-relaxed text-lg">{feature.description}</p>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
