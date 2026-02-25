'use client'

import { useState, useEffect } from 'react'
import UploadZone from '@/components/upload-zone'
import RoastResults from '@/components/roast-results'
import Header from '@/components/header'
import FeaturesSection from '@/components/features-section'
import FAQSection from '@/components/faq-section'
import AboutSection from '@/components/about-section'
import ContactSection from '@/components/contact-section'
import Footer from '@/components/footer'

export default function Home() {
  const [roastData, setRoastData] = useState<any>(null)
  const [isLoading, setIsLoading] = useState(false)
  const [fileName, setFileName] = useState('')
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  const handleUploadComplete = (data: any) => {
    if (data && typeof data === 'object') {
      setRoastData(data)
    }
    setIsLoading(false)
  }

  const handleUploadStart = () => {
    setIsLoading(true)
  }

  const handleReset = () => {
    setRoastData(null)
    setFileName('')
  }

  return (
    <>
      <main className="min-h-screen bg-gradient-to-b from-background via-background to-secondary/8">
        <Header />
        <div className="container mx-auto px-4 py-8 sm:py-12">
          {!roastData ? (
            <>
              <UploadZone 
                onUploadStart={handleUploadStart}
                onUploadComplete={handleUploadComplete}
                setFileName={setFileName}
              />
              <FeaturesSection />
            </>
          ) : (
            <RoastResults data={roastData} fileName={fileName} onReset={handleReset} />
          )}
        </div>
      </main>
      {!roastData && (
        <>
          <FAQSection />
          <AboutSection />
          <ContactSection />
          <Footer />
        </>
      )}
    </>
  )
}
