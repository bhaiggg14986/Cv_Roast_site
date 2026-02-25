'use client'

import { useEffect, useState } from 'react'
import { Linkedin, Twitter, Mail, Github, Heart } from 'lucide-react'

export default function Footer() {
  const [currentYear, setCurrentYear] = useState(2026)

  useEffect(() => {
    setCurrentYear(new Date().getFullYear())
  }, [])

  return (
    <footer className="bg-foreground/2 border-t border-border/20">
      <div className="container mx-auto px-4 sm:px-8 py-28 md:py-32">
        {/* Main Content */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-16 mb-20">
          {/* Brand */}
          <div className="space-y-5">
            <div className="flex items-center gap-4">
              <div className="w-11 h-11 rounded-2xl bg-gradient-to-br from-primary to-secondary flex items-center justify-center shadow-lg">
                <span className="text-xl font-bold">🔥</span>
              </div>
              <h3 className="font-bold text-2xl">CV Roaster</h3>
            </div>
            <p className="text-muted-foreground text-base leading-relaxed">
              Transform your resume with witty, constructive AI feedback.
            </p>
          </div>

          {/* Product */}
          <div>
            <h4 className="font-bold text-foreground mb-6 text-sm uppercase tracking-widest">Product</h4>
            <ul className="space-y-4 text-base">
              <li>
                <a href="#" className="text-muted-foreground hover:text-primary hover:translate-x-1 transition-all inline-block">
                  Features
                </a>
              </li>
              <li>
                <a href="#" className="text-muted-foreground hover:text-primary hover:translate-x-1 transition-all inline-block">
                  How it Works
                </a>
              </li>
              <li>
                <a href="#" className="text-muted-foreground hover:text-primary hover:translate-x-1 transition-all inline-block">
                  Pricing
                </a>
              </li>
              <li>
                <a href="#" className="text-muted-foreground hover:text-primary hover:translate-x-1 transition-all inline-block">
                  FAQ
                </a>
              </li>
            </ul>
          </div>

          {/* Support */}
          <div>
            <h4 className="font-bold text-foreground mb-6 text-sm uppercase tracking-widest">Support</h4>
            <ul className="space-y-4 text-base">
              <li>
                <a href="#" className="text-muted-foreground hover:text-primary hover:translate-x-1 transition-all inline-block">
                  Documentation
                </a>
              </li>
              <li>
                <a href="#" className="text-muted-foreground hover:text-primary hover:translate-x-1 transition-all inline-block">
                  Privacy Policy
                </a>
              </li>
              <li>
                <a href="#" className="text-muted-foreground hover:text-primary hover:translate-x-1 transition-all inline-block">
                  Terms of Service
                </a>
              </li>
              <li>
                <a href="#" className="text-muted-foreground hover:text-primary hover:translate-x-1 transition-all inline-block">
                  Contact
                </a>
              </li>
            </ul>
          </div>

          {/* Social */}
          <div>
            <h4 className="font-bold text-foreground mb-6 text-sm uppercase tracking-widest">Connect</h4>
            <div className="flex gap-3">
              <a 
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2.5 rounded-xl bg-secondary/10 hover:bg-secondary/25 text-secondary hover:shadow-lg transition-all duration-300 hover:scale-110"
                aria-label="LinkedIn"
              >
                <Linkedin className="w-5 h-5" />
              </a>
              <a 
                href="https://twitter.com"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2.5 rounded-xl bg-blue-500/10 hover:bg-blue-500/25 text-blue-500 hover:shadow-lg transition-all duration-300 hover:scale-110"
                aria-label="Twitter"
              >
                <Twitter className="w-5 h-5" />
              </a>
              <a 
                href="https://github.com"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2.5 rounded-xl bg-foreground/10 hover:bg-foreground/20 text-foreground hover:shadow-lg transition-all duration-300 hover:scale-110"
                aria-label="GitHub"
              >
                <Github className="w-5 h-5" />
              </a>
              <a 
                href="mailto:hello@cvroaster.com"
                className="p-2.5 rounded-xl bg-primary/10 hover:bg-primary/25 text-primary hover:shadow-lg transition-all duration-300 hover:scale-110"
                aria-label="Email"
              >
                <Mail className="w-5 h-5" />
              </a>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-border/20 my-16" />

        {/* Bottom */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-8 text-base">
          <p className="text-muted-foreground flex items-center gap-2">
            Made with <Heart className="w-5 h-5 text-red-500 fill-red-500" /> • © {currentYear} CV Roaster
          </p>
          <p className="text-muted-foreground">
            Powered by <span className="text-primary font-bold">OpenAI GPT-4</span>
          </p>
        </div>
      </div>
    </footer>
  )
}
