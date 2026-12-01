import React, { useState, useEffect } from 'react'
import { Download, ArrowRight, Github, Linkedin, MapPin } from 'lucide-react'

const words = ['Tech Enthusiast', 'Creative Thinker', 'Problem Solver', 'Aspiring Developer']

function useTyping() {
  const [text, setText] = useState('')
  const [wi, setWi]     = useState(0)
  const [phase, setPhase] = useState('typing')

  useEffect(() => {
    const word = words[wi % words.length]
    if (phase === 'typing') {
      if (text.length < word.length) {
        const t = setTimeout(() => setText(word.slice(0, text.length + 1)), 85)
        return () => clearTimeout(t)
      } else {
        const t = setTimeout(() => setPhase('deleting'), 2000)
        return () => clearTimeout(t)
      }
    } else {
      if (text.length > 0) {
        const t = setTimeout(() => setText(text.slice(0, -1)), 50)
        return () => clearTimeout(t)
      } else {
        setWi(i => i + 1)
        setPhase('typing')
      }
    }
  }, [text, phase, wi])

  return text
}

export default function Hero() {
  const typed = useTyping()

  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden bg-rose-pattern dark:bg-dark-800 bg-[#FAF8F6]">
      <div className="absolute inset-0 bg-hero-gradient pointer-events-none" />
      <div className="absolute top-1/4 right-1/4 w-72 h-72 rounded-full blur-3xl animate-float-slow pointer-events-none" style={{ background: 'rgba(168,121,105,0.06)' }} />

      <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8 lg:px-10 py-28 w-full">
        <div className="grid lg:grid-cols-2 gap-14 items-center">

          {/* Left */}
          <div className="text-center lg:text-left space-y-5 order-2 lg:order-1">
            <div className="reveal">
              <span className="font-lab text-xs tracking-[0.3em] uppercase" style={{ color: '#A87969' }}>Hello, I'm</span>
            </div>
            <div className="reveal">
              <h1 className="font-dis font-semibold leading-tight" style={{ fontSize: 'clamp(2.5rem, 6vw, 4.5rem)' }}>
                Gouthami<br />
                <span className="text-rose-gradient">Bhandari</span>
              </h1>
            </div>
            <div className="reveal">
              <p className="font-sig text-3xl" style={{ color: 'rgba(168,121,105,0.7)' }}>Gouthami Bhandari</p>
            </div>
            <div className="reveal">
              <p className="font-lab text-xs tracking-[0.25em] uppercase dark:text-ink-secondary text-[#716965]">
                Computer Science &amp; Engineering Student
              </p>
            </div>
            <div className="reveal">
              <p className="font-dis italic text-xl sm:text-2xl" style={{ color: '#A87969' }}>"Turning Ideas into Technology."</p>
            </div>
            <div className="reveal h-7 flex items-center justify-center lg:justify-start">
              <span className="font-lab text-sm tracking-widest dark:text-ink-secondary text-[#716965] typing-cursor">{typed}</span>
            </div>
            <p className="reveal dark:text-ink-secondary text-[#716965] leading-relaxed max-w-lg mx-auto lg:mx-0">
              I am a passionate CSE student interested in programming, technology, innovation and building practical solutions through creative problem-solving.
            </p>
            <div className="reveal flex items-center justify-center lg:justify-start gap-1.5 text-sm dark:text-[#857F7C] text-[#716965]">
              <MapPin size={14} style={{ color: '#A87969' }} />
              Shivamogga, Karnataka, India
            </div>
            <div className="reveal flex flex-wrap gap-3 justify-center lg:justify-start">
              <a href="/Gouthami_Bhandari_Resume.pdf" download="Gouthami_Bhandari_Resume.pdf" className="btn-rose">
                <Download size={15} />Download Resume
              </a>
              <button onClick={() => document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })} className="btn-outline-rose">
                Explore Projects<ArrowRight size={15} />
              </button>
            </div>
            <div className="reveal flex items-center gap-5 justify-center lg:justify-start">
              <span className="font-lab text-xs tracking-widest uppercase dark:text-[#857F7C] text-[#716965]">Find me on</span>
              <a href="https://github.com/gouthu12-hub" target="_blank" rel="noopener noreferrer" className="dark:text-ink-secondary text-[#716965] hover:text-[#A87969] transition-colors">
                <Github size={18} />
              </a>
              <a href="#" className="dark:text-ink-secondary text-[#716965] hover:text-[#A87969] transition-colors">
                <Linkedin size={18} />
              </a>
            </div>
          </div>

          {/* Right — Photo */}
          <div className="reveal flex justify-center lg:justify-end order-1 lg:order-2">
            <div className="relative">
              <div className="absolute -inset-6 rounded-3xl blur-2xl" style={{ background: 'rgba(168,121,105,0.15)' }} />
              {/* Badges */}
              <div className="absolute -top-3 -left-5 z-20 glass-rose px-4 py-2.5 animate-float">
                <div className="font-hed font-bold text-lg leading-none" style={{ color: '#A87969' }}>8.4</div>
                <div className="dark:text-ink-secondary text-[#716965] text-xs font-lab">CGPA</div>
              </div>
              <div className="absolute -bottom-3 -right-5 z-20 glass-rose px-4 py-2.5 animate-float" style={{ animationDelay: '0.8s' }}>
                <div className="font-hed font-bold text-lg leading-none" style={{ color: '#A87969' }}>3+</div>
                <div className="dark:text-ink-secondary text-[#716965] text-xs font-lab">Hackathons</div>
              </div>
              {/* Photo frame */}
              <div className="relative w-72 h-72 sm:w-80 sm:h-80 lg:w-[340px] lg:h-[340px]">
                <div className="absolute -inset-0.5 rounded-2xl" style={{ background: 'linear-gradient(135deg,#A87969,#D9B4A7,#A87969)' }} />
                <div className="relative w-full h-full rounded-2xl overflow-hidden" style={{ border: '2px solid rgba(168,121,105,0.5)' }}>
                  <img
                    src="/gouthami.jpg"
                    alt="Gouthami Bhandari"
                    className="w-full h-full object-cover object-top"
                    onError={e => { e.target.style.display = 'none'; e.target.nextSibling.style.display = 'flex' }}
                  />
                  <div className="absolute inset-0 items-center justify-center hidden" style={{ background: 'linear-gradient(135deg,#A87969,#8B5E50)' }}>
                    <span className="font-sig text-7xl text-white">GB</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  )
}
