import React, { useState, useEffect } from 'react'
import { Menu, X, Sun, Moon, Search } from 'lucide-react'

const links = [
  { label: 'Home',           id: 'home' },
  { label: 'About',          id: 'about' },
  { label: 'Skills',         id: 'skills' },
  { label: 'Projects',       id: 'projects' },
  { label: 'Experience',     id: 'experience' },
  { label: 'Certifications', id: 'certifications' },
  { label: 'Contact',        id: 'contact' },
]

function go(id) {
  document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
}

export default function Navbar({ dark, toggleTheme }) {
  const [scrolled, setScrolled] = useState(false)
  const [active,   setActive]   = useState('home')
  const [mobile,   setMobile]   = useState(false)

  useEffect(() => {
    const fn = () => {
      setScrolled(window.scrollY > 30)
      for (let i = links.length - 1; i >= 0; i--) {
        const el = document.getElementById(links[i].id)
        if (el && window.scrollY >= el.offsetTop - 110) { setActive(links[i].id); break }
      }
    }
    window.addEventListener('scroll', fn, { passive: true })
    return () => window.removeEventListener('scroll', fn)
  }, [])

  const bg = scrolled
    ? (dark ? 'bg-[#171719]/90 backdrop-blur-xl border-b border-white/5' : 'bg-[#FAF8F6]/90 backdrop-blur-xl border-b border-black/5')
    : 'bg-transparent'

  return (
    <header className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${bg}`}>
      <nav className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
        <div className="flex items-center justify-between h-16">

          {/* Logo */}
          <button onClick={() => go('home')} className="font-sig text-3xl leading-none" style={{ color: '#A87969' }}>
            GB
          </button>

          {/* Desktop links */}
          <ul className="hidden lg:flex items-center gap-1">
            {links.map(l => (
              <li key={l.id}>
                <button
                  onClick={() => { go(l.id); setMobile(false) }}
                  className="nav-link"
                  style={{ color: active === l.id ? '#A87969' : '' }}
                >
                  {l.label}
                </button>
              </li>
            ))}
          </ul>

          {/* Right */}
          <div className="flex items-center gap-2">
            <button onClick={toggleTheme} className="p-2 rounded-lg transition-colors nav-link">
              {dark ? <Sun size={17} /> : <Moon size={17} />}
            </button>
            <a
              href="/Gouthami_Bhandari_Resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:inline-flex btn-rose py-2 px-4 text-xs"
            >
              Resume
            </a>
            <button onClick={() => setMobile(m => !m)} className="lg:hidden p-2 rounded-lg nav-link">
              {mobile ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile */}
      <div className={`lg:hidden overflow-hidden transition-all duration-300 ${mobile ? 'max-h-screen' : 'max-h-0'}`}>
        <div className={`px-5 pb-5 pt-2 border-t ${dark ? 'bg-[#202024]/95 border-white/5' : 'bg-[#F0EBE7]/95 border-black/5'}`}>
          {links.map(l => (
            <button key={l.id} onClick={() => { go(l.id); setMobile(false) }}
              className="block w-full text-left nav-link py-3"
              style={{ color: active === l.id ? '#A87969' : '' }}>
              {l.label}
            </button>
          ))}
          <a href="/Gouthami_Bhandari_Resume.pdf" target="_blank" rel="noopener noreferrer"
            className="mt-3 btn-rose w-full justify-center py-2.5 flex">
            View Resume
          </a>
        </div>
      </div>
    </header>
  )
}
