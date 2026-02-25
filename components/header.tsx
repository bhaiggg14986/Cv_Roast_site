'use client'

import { useState, useEffect } from 'react'
import { useTheme } from 'next-themes'
import { Menu, X, Moon, Sun } from 'lucide-react'

const menuItems = [
  { label: 'Features', href: '#features' },
  { label: 'How It Works', href: '#how-it-works' },
  { label: 'Pricing', href: '#pricing' },
  { label: 'FAQ', href: '#faq' },
  { label: 'Contact', href: '#contact' },
]

export default function Header() {
  const [language, setLanguage] = useState('en')
  const [mounted, setMounted] = useState(false)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const { theme, setTheme } = useTheme()

  useEffect(() => {
    setMounted(true)
  }, [])

  const toggleTheme = () => {
    setTheme(theme === 'light' ? 'dark' : 'light')
  }

  if (!mounted) {
    return (
      <header className="sticky top-0 z-50 border-b border-border/30 bg-card/40 backdrop-blur-xl">
        <div className="container mx-auto px-4 sm:px-8 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="w-11 h-11 rounded-2xl bg-gradient-to-br from-primary via-purple-500 to-secondary flex items-center justify-center">
                <span className="text-xl font-bold">🔥</span>
              </div>
              <h1 className="text-3xl font-bold tracking-tight text-foreground">CV Roaster</h1>
            </div>
            <button disabled className="p-2 rounded-lg bg-muted/30 opacity-50 cursor-not-allowed">
              <Sun className="w-5 h-5" />
            </button>
          </div>
        </div>
      </header>
    )
  }

  return (
    <header className="sticky top-0 z-50 border-b border-border/30 bg-card/40 backdrop-blur-xl">
      <div className="container mx-auto px-4 sm:px-8 py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <div className="flex items-center gap-4">
            <div className="w-11 h-11 rounded-2xl bg-gradient-to-br from-primary via-purple-500 to-secondary flex items-center justify-center shadow-xl">
              <span className="text-xl font-bold">🔥</span>
            </div>
            <h1 className="text-3xl font-bold tracking-tight text-foreground">CV Roaster</h1>
          </div>

          {/* Desktop Menu */}
          <nav className="hidden md:flex items-center gap-1">
            {menuItems.map((item) => (
              <a
                key={item.label}
                href={item.href}
                className="px-4 py-2 text-sm font-medium text-foreground hover:text-primary hover:bg-primary/5 rounded-lg transition-all"
              >
                {item.label}
              </a>
            ))}
          </nav>

          {/* Right Section */}
          <div className="flex items-center gap-2">
            <button
              onClick={toggleTheme}
              className="p-2.5 rounded-lg border border-border/40 hover:bg-primary/5 transition-colors text-foreground"
              title="Toggle theme"
            >
              {theme === 'light' ? (
                <Moon className="w-5 h-5" />
              ) : (
                <Sun className="w-5 h-5" />
              )}
            </button>

            <button
              onClick={() => setLanguage(language === 'en' ? 'pt' : 'en')}
              className="hidden sm:block px-4 py-2 text-sm font-medium rounded-lg border border-border/40 hover:bg-primary/5 transition-colors text-foreground"
              title="Translate to English"
            >
              {language === 'en' ? 'EN' : 'PT'}
            </button>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2.5 rounded-lg border border-border/40 hover:bg-primary/5 transition-colors"
            >
              {mobileMenuOpen ? (
                <X className="w-5 h-5 text-foreground" />
              ) : (
                <Menu className="w-5 h-5 text-foreground" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <nav className="md:hidden mt-4 pb-4 space-y-1 border-t border-border/30 pt-4">
            {menuItems.map((item) => (
              <a
                key={item.label}
                href={item.href}
                className="block px-4 py-2.5 text-sm font-medium text-foreground hover:text-primary hover:bg-primary/5 rounded-lg transition-all"
                onClick={() => setMobileMenuOpen(false)}
              >
                {item.label}
              </a>
            ))}
            <button
              onClick={() => {
                setLanguage(language === 'en' ? 'pt' : 'en')
                setMobileMenuOpen(false)
              }}
              className="w-full text-left px-4 py-2.5 text-sm font-medium text-foreground hover:text-primary hover:bg-primary/5 rounded-lg transition-all"
            >
              Language: {language === 'en' ? 'English' : 'Português'}
            </button>
          </nav>
        )}
      </div>
    </header>
  )
}
