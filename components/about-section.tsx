'use client'

import { Linkedin, Twitter, Mail } from 'lucide-react'

export default function AboutSection() {
  return (
    <section className="py-16 md:py-24 px-4 bg-gradient-to-b from-background to-secondary/5">
      <div className="container mx-auto max-w-5xl">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Owner Image */}
          <div className="relative">
            <div className="relative rounded-2xl overflow-hidden border-2 border-primary/20 bg-gradient-to-br from-primary/10 to-secondary/10 p-1">
              <img 
                src="/owner.png" 
                alt="CV Roaster Owner" 
                className="w-full h-auto rounded-xl object-contain"
              />
            </div>
            <div className="absolute -bottom-4 -right-4 w-24 h-24 rounded-full border-4 border-background bg-primary/10 blur-2xl" />
            <div className="absolute -top-4 -left-4 w-32 h-32 rounded-full border-4 border-background bg-secondary/10 blur-2xl" />
          </div>

          {/* Content */}
          <div className="space-y-6">
            <div>
              <p className="text-primary font-semibold mb-2 text-sm tracking-wide uppercase">Meet the Creator</p>
              <h2 className="text-4xl md:text-5xl font-bold mb-4 leading-tight">
                Crafting Tools That Matter
              </h2>
              <p className="text-lg text-muted-foreground leading-relaxed mb-4">
                CV Roaster was born from a simple idea: job seekers deserve honest, constructive feedback on their CVs. 
              </p>
              <p className="text-lg text-muted-foreground leading-relaxed">
                As a software engineer and career coach, I combined AI technology with real-world recruitment insights to create a tool that doesn't just tell you what's wrong—it shows you how to fix it with wit and wisdom.
              </p>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 gap-4 py-6 border-t border-b border-border">
              <div>
                <p className="text-2xl font-bold text-primary">10K+</p>
                <p className="text-sm text-muted-foreground">CVs Analyzed</p>
              </div>
              <div>
                <p className="text-2xl font-bold text-primary">95%</p>
                <p className="text-sm text-muted-foreground">Satisfaction Rate</p>
              </div>
            </div>

            {/* Social Links */}
            <div className="flex items-center gap-3 pt-4">
              <p className="text-sm font-medium text-muted-foreground">Connect with me:</p>
              <a 
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 rounded-lg bg-secondary/10 hover:bg-secondary/20 text-secondary transition-all duration-200 hover:scale-110"
                aria-label="LinkedIn"
              >
                <Linkedin className="w-5 h-5" />
              </a>
              <a 
                href="https://twitter.com"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 rounded-lg bg-blue-500/10 hover:bg-blue-500/20 text-blue-500 transition-all duration-200 hover:scale-110"
                aria-label="Twitter"
              >
                <Twitter className="w-5 h-5" />
              </a>
              <a 
                href="mailto:hello@cvroaster.com"
                className="p-2 rounded-lg bg-primary/10 hover:bg-primary/20 text-primary transition-all duration-200 hover:scale-110"
                aria-label="Email"
              >
                <Mail className="w-5 h-5" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
