import React, { useState, useEffect } from 'react'
import Navbar        from './components/Navbar'
import Hero          from './components/Hero'
import About         from './components/About'
import Skills        from './components/Skills'
import Projects      from './components/Projects'
import Experience    from './components/Experience'
import Certifications from './components/Certifications'
import Contact       from './components/Contact'
import Footer        from './components/Footer'
import BackToTop     from './components/BackToTop'
import SearchModal, { SearchTrigger } from './components/Search'
import { useScrollRevealAll } from './hooks/useScrollReveal'

export default function App() {
  const [loading,    setLoading]    = useState(true)
  const [searchOpen, setSearchOpen] = useState(false)

  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 1000)
    return () => clearTimeout(t)
  }, [])

  useScrollRevealAll('.reveal')

  if (loading) return (
    <div className="fixed inset-0 dark:bg-dark-800 bg-light-900 flex items-center justify-center z-[999]">
      <div className="text-center space-y-4">
        <p className="font-sig text-5xl text-rose-gold animate-pulse-soft">GB</p>
        <div className="w-32 h-px bg-gradient-to-r from-transparent via-rose-gold to-transparent mx-auto" />
        <p className="font-lab text-xs tracking-widest text-ink-secondary uppercase">Loading...</p>
      </div>
    </div>
  )

  return (
    <div className="min-h-screen dark:bg-dark-800 bg-light-900 dark:text-ink-primary text-ink-dark overflow-x-hidden transition-colors duration-300">
      <Navbar onSearch={() => setSearchOpen(true)} />
      <main>
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Experience />
        <Certifications />
        <Contact />
      </main>
      <Footer />
      <BackToTop />
      <SearchModal isOpen={searchOpen} onClose={() => setSearchOpen(false)} />
    </div>
  )
}
