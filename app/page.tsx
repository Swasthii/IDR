'use client'

import { useEffect, useRef } from 'react'
import Navigation from '@/components/navigation'
import Hero from '@/components/hero'
import About from '@/components/about'
import Services from '@/components/services'
import Community from '@/components/community'
import Contact from '@/components/contact'
import Footer from '@/components/footer'

export default function Home() {
  return (
    <main className="bg-background text-foreground">
      <Navigation />
      <Hero />
      <About />
      <Services />
      <Community />
      <Contact />
      <Footer />
    </main>
  )
}
