'use client'

import { Mail, MessageCircle } from 'lucide-react'
import { Button } from '@/components/ui/button'

export default function ContactSection() {
  return (
    <section className="py-16 md:py-24 px-4 bg-gradient-to-b from-background via-secondary/5 to-background">
      <div className="container mx-auto max-w-4xl">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Get in Touch</h2>
          <p className="text-muted-foreground text-lg">
            Have questions or want to collaborate? Reach out to us through any of these channels.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {/* Email Contact */}
          <div className="group relative overflow-hidden rounded-xl border border-border bg-card p-8 hover:border-primary/50 transition-all duration-300 hover:shadow-lg hover:shadow-primary/10">
            <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            <div className="relative flex flex-col h-full">
              <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                <Mail className="w-6 h-6 text-primary" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Email</h3>
              <p className="text-muted-foreground mb-6 flex-1">
                Send us an email and we'll respond as soon as possible.
              </p>
              <a 
                href="mailto:hello@cvroaster.com"
                className="text-primary hover:text-primary/80 font-medium transition-colors"
              >
                hello@cvroaster.com
              </a>
            </div>
          </div>

          {/* WhatsApp Contact */}
          <div className="group relative overflow-hidden rounded-xl border border-border bg-card p-8 hover:border-green-500/50 transition-all duration-300 hover:shadow-lg hover:shadow-green-500/10">
            <div className="absolute inset-0 bg-gradient-to-br from-green-500/5 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            <div className="relative flex flex-col h-full">
              <div className="w-12 h-12 rounded-lg bg-green-500/10 flex items-center justify-center mb-4">
                <MessageCircle className="w-6 h-6 text-green-500" />
              </div>
              <h3 className="text-xl font-semibold mb-2">WhatsApp</h3>
              <p className="text-muted-foreground mb-6 flex-1">
                Chat with us directly on WhatsApp for instant support.
              </p>
              <a 
                href="https://wa.me/5511999999999?text=Hi%20CV%20Roaster"
                target="_blank"
                rel="noopener noreferrer"
                className="text-green-500 hover:text-green-600 font-medium transition-colors"
              >
                +55 (11) 99999-9999
              </a>
            </div>
          </div>
        </div>

        {/* Contact Form Section */}
        <div className="mt-12 rounded-xl border border-border bg-card p-8 md:p-12">
          <h3 className="text-2xl font-bold mb-6">Send us a Message</h3>
          <form className="space-y-6">
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <label htmlFor="name" className="block text-sm font-medium mb-2">Name</label>
                <input 
                  id="name"
                  type="text" 
                  placeholder="Your name"
                  className="w-full px-4 py-2 rounded-lg border border-border bg-background focus:border-primary focus:outline-none transition-colors"
                />
              </div>
              <div>
                <label htmlFor="email" className="block text-sm font-medium mb-2">Email</label>
                <input 
                  id="email"
                  type="email" 
                  placeholder="your@email.com"
                  className="w-full px-4 py-2 rounded-lg border border-border bg-background focus:border-primary focus:outline-none transition-colors"
                />
              </div>
            </div>
            <div>
              <label htmlFor="subject" className="block text-sm font-medium mb-2">Subject</label>
              <input 
                id="subject"
                type="text" 
                placeholder="What is this about?"
                className="w-full px-4 py-2 rounded-lg border border-border bg-background focus:border-primary focus:outline-none transition-colors"
              />
            </div>
            <div>
              <label htmlFor="message" className="block text-sm font-medium mb-2">Message</label>
              <textarea 
                id="message"
                placeholder="Your message..."
                rows={5}
                className="w-full px-4 py-2 rounded-lg border border-border bg-background focus:border-primary focus:outline-none transition-colors resize-none"
              />
            </div>
            <Button className="w-full md:w-auto">Send Message</Button>
          </form>
        </div>
      </div>
    </section>
  )
}
