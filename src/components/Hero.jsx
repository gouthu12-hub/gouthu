import React from 'react'
import { Download, ArrowRight, Github, Linkedin, MapPin } from 'lucide-react'
import { useTypingEffect } from '../hooks/useTypingEffect'
import { useTheme } from '../context/ThemeContext'
import ProfilePhoto from './ProfilePhoto'

const words = ['Tech Enthusiast', 'Creative Thinker', 'Problem Solver', 'Aspiring Developer']

function scrollTo(id) {
  document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
}

export default function Hero() {
  const { dark } = useTheme()
  const typed    = useTypingEffect(words, 80, 45, 2000)

  return (
    <section
      id="home"
      className={`relative min-h-screen flex items-center justify-center overflow-hidden bg-rose-pattern
        ${dark ? 'bg-dark-800' : 'bg-light-900'}`}
    >
      {/* BG gradient */}
      <div className={`absolute inset-0 ${dark ? 'bg-hero-gradient' : 'bg-hero-gradient-lt'} pointer-events-none`} />
      {/* Orbs */}
      <div className="absolute top-1/4 right-1/4 w-72 h-72 bg-rose-gold/6 rounded-full blur-3xl animate-float-slow pointer-events-none" />
      <div className="absolute bottom-1/4 left-1/4 w-56 h-56 bg-rose-gold/4 rounded-full blur-3xl animate-float pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8 lg:px-10 py-28 w-full">
        <div className="grid lg:grid-cols-2 gap-14 items-center">

          {/* ── LEFT: Text ── */}
          <div className="text-center lg:text-left space-y-6 order-2 lg:order-1">

            {/* Hello label */}
            <div className="reveal">
              <span className="font-lab text-xs tracking-[0.3em] uppercase text-rose-gold">Hello, I'm</span>
            </div>

            {/* Name — display font */}
            <div className="reveal">
              <h1 className="font-dis font-semibold text-5xl sm:text-6xl lg:text-7xl leading-tight dark:text-ink-primary text-ink-dark">
                Gouthami
                <br />
                <span className="text-rose-gradient">Bhandari</span>
              </h1>
            </div>

            {/* Signature */}
            <div className="reveal">
              <p className="font-sig text-3xl text-rose-gold/70">Gouthami Bhandari</p>
            </div>

            {/* Title */}
            <div className="reveal">
              <p className="font-lab text-xs tracking-[0.25em] uppercase dark:text-ink-secondary text-ink-mid">
                Computer Science &amp; Engineering Student
              </p>
            </div>

            {/* Tagline */}
            <div className="reveal">
              <p className="font-dis italic text-xl sm:text-2xl text-rose-gold">
                "Turning Ideas into Technology."
              </p>
            </div>

            {/* Typing */}
            <div className="reveal h-7 flex items-center justify-center lg:justify-start">
              <span className="font-lab text-sm tracking-widest dark:text-ink-secondary text-ink-mid typing-cursor">{typed}</span>
            </div>

            {/* Bio */}
            <p className="reveal dark:text-ink-secondary text-ink-mid leading-relaxed text-base max-w-lg mx-auto lg:mx-0">
              I am a passionate CSE student interested in programming, technology, innovation
              and building practical solutions through creative problem-solving.
            </p>

            {/* Location */}
            <div className="reveal flex items-center justify-center lg:justify-start gap-1.5 dark:text-ink-muted text-ink-mid text-sm">
              <MapPin size={14} className="text-rose-gold" />
              Shivamogga, Karnataka, India
            </div>

            {/* CTAs */}
            <div className="reveal flex flex-wrap gap-3 justify-center lg:justify-start">
              <a
                href="/Gouthami_Bhandari_Resume.pdf"
                download="Gouthami_Bhandari_Resume.pdf"
                className="btn-rose"
              >
                <Download size={15} />
                Download Resume
              </a>
              <button onClick={() => scrollTo('projects')} className="btn-outline-rose">
                Explore Projects
                <ArrowRight size={15} />
              </button>
            </div>

            {/* Socials */}
            <div className="reveal flex items-center gap-5 justify-center lg:justify-start">
              <span className="font-lab text-xs tracking-widest dark:text-ink-muted text-ink-mid uppercase">Find me on</span>
              <a
                href="https://github.com/gouthu12-hub"
                target="_blank" rel="noopener noreferrer"
                className="dark:text-ink-secondary text-ink-mid hover:text-rose-gold transition-colors duration-200"
                aria-label="GitHub"
              >
                <Github size={18} />
              </a>
              <a
                href="#"
                className="dark:text-ink-secondary text-ink-mid hover:text-rose-gold transition-colors duration-200"
                aria-label="LinkedIn"
              >
                <Linkedin size={18} />
              </a>
            </div>
          </div>

          {/* ── RIGHT: Photo ── */}
          <div className="reveal flex justify-center lg:justify-end order-1 lg:order-2">
            <div className="relative">
              {/* Rose glow */}
              <div className="absolute -inset-6 bg-gradient-to-br from-rose-gold/20 to-rose-soft/10 rounded-3xl blur-2xl" />
              {/* Floating badges */}
              <div className={`absolute -top-3 -left-5 z-20 glass-rose px-4 py-2.5 shadow-rose-md animate-float`}>
                <div className="text-rose-gold font-hed font-bold text-lg leading-none">8.4</div>
                <div className="dark:text-ink-secondary text-ink-mid text-xs font-lab">CGPA</div>
              </div>
              <div className={`absolute -bottom-3 -right-5 z-20 glass-rose px-4 py-2.5 shadow-rose-md animate-float`} style={{ animationDelay: '0.8s' }}>
                <div className="text-rose-gold font-hed font-bold text-lg leading-none">3+</div>
                <div className="dark:text-ink-secondary text-ink-mid text-xs font-lab">Hackathons</div>
              </div>
              <div className={`absolute top-1/2 -translate-y-1/2 -right-10 z-20 glass-rose px-3 py-2.5 shadow-rose-md animate-float`} style={{ animationDelay: '0.4s' }}>
                <div className="text-rose-gold font-hed font-bold text-sm leading-none">AI</div>
                <div className="dark:text-ink-secondary text-ink-mid text-xs font-lab">Cert.</div>
              </div>

              <ProfilePhoto size="hero" />
            </div>
          </div>

        </div>

        {/* Scroll cue */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-40 animate-bounce">
          <span className="font-lab text-xs tracking-widest uppercase dark:text-ink-muted text-ink-mid">Scroll</span>
          <div className="w-px h-8 bg-gradient-to-b from-rose-gold to-transparent" />
        </div>
      </div>
    </section>
  )
}
