import React from 'react'
import { Github, Mail, Heart, ArrowUp } from 'lucide-react'

export default function Footer() {
  return (
    <footer className="relative dark:bg-dark-900 bg-[#F0EBE7] py-12" style={{ borderTop:'1px solid rgba(168,121,105,0.15)' }}>
      <div className="absolute top-0 inset-x-0 h-px" style={{ background:'linear-gradient(to right,transparent,rgba(168,121,105,0.3),transparent)' }} />
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-10">
          <div>
            <p className="font-sig text-4xl mb-3" style={{ color:'#A87969' }}>GB</p>
            <p className="font-dis italic text-sm mb-3" style={{ color:'rgba(168,121,105,0.7)' }}>"Turning Ideas into Technology."</p>
            <p className="dark:text-ink-secondary text-[#716965] text-sm">CS&E Student at PESITM, Shivamogga.</p>
          </div>
          <div>
            <p className="font-lab text-xs tracking-widest uppercase mb-4" style={{ color:'#A87969' }}>Quick Links</p>
            <ul className="space-y-2">
              {['about','skills','projects','experience','certifications','contact'].map(id => (
                <li key={id}><button onClick={() => document.getElementById(id)?.scrollIntoView({ behavior:'smooth' })} className="font-lab text-xs tracking-wider uppercase dark:text-ink-secondary text-[#716965] hover:text-[#A87969] transition-colors capitalize">{id}</button></li>
              ))}
            </ul>
          </div>
          <div>
            <p className="font-lab text-xs tracking-widest uppercase mb-4" style={{ color:'#A87969' }}>Contact</p>
            <div className="space-y-3">
              <a href="mailto:gouthami6030@gmail.com" className="flex items-center gap-2 dark:text-ink-secondary text-[#716965] hover:text-[#A87969] text-sm transition-colors">
                <Mail size={14} />gouthami6030@gmail.com
              </a>
              <a href="https://github.com/gouthu12-hub" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 dark:text-ink-secondary text-[#716965] hover:text-[#A87969] text-sm transition-colors">
                <Github size={14} />github.com/gouthu12-hub
              </a>
            </div>
          </div>
        </div>
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4" style={{ borderTop:'1px solid rgba(168,121,105,0.1)' }}>
          <p className="dark:text-ink-muted text-[#716965] text-sm flex items-center gap-1.5">
            Built with <Heart size={12} className="fill-current" style={{ color:'#A87969' }} /> by Gouthami Bhandari · {new Date().getFullYear()}
          </p>
          <p className="font-mono text-xs dark:text-ink-muted text-[#716965]">React · Vite · Tailwind CSS</p>
          <button onClick={() => window.scrollTo({ top:0, behavior:'smooth' })} className="flex items-center gap-1.5 dark:text-ink-secondary text-[#716965] hover:text-[#A87969] text-sm transition-colors">
            <ArrowUp size={14} />Back to top
          </button>
        </div>
      </div>
    </footer>
  )
}
