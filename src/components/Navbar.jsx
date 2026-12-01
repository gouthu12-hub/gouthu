import React, { useState, useEffect } from 'react'
import { Menu, X, Sun, Moon, Search } from 'lucide-react'
import { useTheme } from '../context/ThemeContext'

const links = [
  { label: 'Home',           id: 'home' },
  { label: 'About',          id: 'about' },
  { label: 'Skills',         id: 'skills' },
  { label: 'Projects',       id: 'projects' },
  { label: 'Experience',     id: 'experience' },
  { label: 'Certifications', id: 'certifications' },
  { label: 'Contact',        id: 'contact' },
]

function scrollTo(id) {
  document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
}

export default function Navbar({ onSearch }) {
  const { dark, toggle } = useTheme()
  const [scrolled, setScrolled]     = useState(false)
  const [active,   setActive]       = useState('home')
  const [mobile,   setMobile]       = useState(false)

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 30)
      for (let i = links.length - 1; i >= 0; i--) {
        const el = document.getElementById(links[i].id)
        if (el && window.scrollY >= el.offsetTop - 110) {
          setActive(links[i].id); break
        }
      }
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const onKey = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key === 'k') { e.preventDefault(); onSearch() }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [onSearch])

  const navBg = scrolled
    ? dark
      ? 'bg-dark-800/90 backdrop-blur-xl border-b border-white/5 shadow-dark-sm'
      : 'bg-light-900/90 backdrop-blur-xl border-b border-ink-dark/5 shadow-sm'
    : 'bg-transparent'

  return (
    <header className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${navBg}`}>
      <nav className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
        <div className="flex items-center justify-between h-16">

          {/* Logo */}
          <button onClick={() => scrollTo('home')} className="font-sig text-3xl text-rose-gold leading-none hover:text-rose-light transition-colors duration-200">
            GB
          </button>

          {/* Desktop links */}
          <ul className="hidden lg:flex items-center gap-1">
            {links.map(l => (
              <li key={l.id}>
                <button
                  onClick={() => { scrollTo(l.id); setMobile(false) }}
                  className={`nav-link ${active === l.id ? 'active' : ''}`}
                >
                  {l.label}
                </button>
              </li>
            ))}
          </ul>

          {/* Right controls */}
          <div className="flex items-center gap-2">
            {/* Search */}
            <button
              onClick={onSearch}
              title="Search (Ctrl+K)"
              className={`p-2 rounded-lg transition-all duration-200 ${dark ? 'text-ink-secondary hover:text-rose-gold hover:bg-white/5' : 'text-ink-mid hover:text-rose-gold hover:bg-ink-dark/5'}`}
            >
              <Search size={17} />
            </button>

            {/* Theme toggle */}
            <button
              onClick={toggle}
              title="Toggle theme"
              className={`p-2 rounded-lg transition-all duration-200 ${dark ? 'text-ink-secondary hover:text-rose-gold hover:bg-white/5' : 'text-ink-mid hover:text-rose-gold hover:bg-ink-dark/5'}`}
            >
              {dark ? <Sun size={17} /> : <Moon size={17} />}
            </button>

            {/* Resume CTA */}
            <a
              href="/Gouthami_Bhandari_Resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:block btn-rose py-2 px-4 text-xs"
            >
              Resume
            </a>

            {/* Hamburger */}
            <button
              onClick={() => setMobile(m => !m)}
              className={`lg:hidden p-2 rounded-lg transition-colors ${dark ? 'text-ink-secondary hover:text-rose-gold' : 'text-ink-mid hover:text-rose-gold'}`}
            >
              {mobile ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile drawer */}
      <div className={`lg:hidden overflow-hidden transition-all duration-300 ${mobile ? 'max-h-screen' : 'max-h-0'}`}>
        <div className={`px-5 pb-5 pt-2 border-t ${dark ? 'bg-dark-700/95 backdrop-blur-xl border-white/5' : 'bg-light-800/95 backdrop-blur-xl border-ink-dark/5'}`}>
          {links.map(l => (
            <button
              key={l.id}
              onClick={() => { scrollTo(l.id); setMobile(false) }}
              className={`block w-full text-left nav-link py-3 ${active === l.id ? 'active' : ''}`}
            >
              {l.label}
            </button>
          ))}
          <a
            href="/Gouthami_Bhandari_Resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="mt-3 btn-rose w-full justify-center py-2.5"
          >
            View Resume
          </a>
        </div>
      </div>
    </header>
  )
}
