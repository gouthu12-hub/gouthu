import React from 'react'
import { Github, Mail, Heart, ArrowUp } from 'lucide-react'
import { useTheme } from '../context/ThemeContext'

function scrollTo(id) { document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' }) }

export default function Footer() {
  const { dark } = useTheme()
  return (
    <footer className={`relative border-t py-12 ${dark ? 'bg-dark-900 border-white/5' : 'bg-light-800 border-ink-dark/5'}`}>
      <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-rose-gold/30 to-transparent" />
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-10">

          {/* Brand */}
          <div>
            <p className="font-sig text-4xl text-rose-gold mb-3">GB</p>
            <p className="font-dis italic text-rose-gold/70 text-sm mb-3">"Turning Ideas into Technology."</p>
            <p className="dark:text-ink-secondary text-ink-mid text-sm">CS&E Student at PESITM, Shivamogga, Karnataka.</p>
          </div>

          {/* Quick links */}
          <div>
            <p className="font-lab text-xs tracking-widest uppercase text-rose-gold mb-4">Quick Links</p>
            <ul className="space-y-2">
              {['about','skills','projects','experience','certifications','contact'].map(id => (
                <li key={id}>
                  <button onClick={() => scrollTo(id)} className="font-lab text-xs tracking-wider uppercase dark:text-ink-secondary text-ink-mid hover:text-rose-gold transition-colors">
                    {id.charAt(0).toUpperCase() + id.slice(1)}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <p className="font-lab text-xs tracking-widest uppercase text-rose-gold mb-4">Contact</p>
            <div className="space-y-3">
              <a href="mailto:gouthami6030@gmail.com" className="flex items-center gap-2 dark:text-ink-secondary text-ink-mid hover:text-rose-gold text-sm transition-colors group">
                <Mail size={14} className="group-hover:scale-110 transition-transform" />gouthami6030@gmail.com
              </a>
              <a href="https://github.com/gouthu12-hub" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 dark:text-ink-secondary text-ink-mid hover:text-rose-gold text-sm transition-colors group">
                <Github size={14} className="group-hover:scale-110 transition-transform" />github.com/gouthu12-hub
              </a>
            </div>
          </div>
        </div>

        <div className={`border-t pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 ${dark ? 'border-white/5' : 'border-ink-dark/5'}`}>
          <p className="dark:text-ink-muted text-ink-mid text-sm flex items-center gap-1.5">
            Built with <Heart size={12} className="text-rose-gold fill-rose-gold" /> by Gouthami Bhandari · {new Date().getFullYear()}
          </p>
          <p className="font-mono text-xs dark:text-ink-muted text-ink-mid">React · Vite · Tailwind CSS</p>
          <button onClick={() => scrollTo('home')} className="flex items-center gap-1.5 dark:text-ink-secondary text-ink-mid hover:text-rose-gold text-sm transition-colors group">
            <ArrowUp size={14} className="group-hover:-translate-y-0.5 transition-transform" />Back to top
          </button>
        </div>
      </div>
    </footer>
  )
}
