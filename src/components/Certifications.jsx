import React from 'react'
import { Award, CheckCircle, BookOpen, GraduationCap } from 'lucide-react'
import { useTheme } from '../context/ThemeContext'

export default function Certifications() {
  const { dark } = useTheme()

  return (
    <section id="certifications" className={`py-24 relative overflow-hidden ${dark ? 'bg-dark-700' : 'bg-light-800'}`}>
      <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-rose-gold/30 to-transparent" />

      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">

        {/* Header */}
        <div className="text-center mb-16">
          <div className="reveal"><span className="section-label mb-4 inline-flex"><Award size={12} />Credentials</span></div>
          <h2 className="reveal section-title mb-3">Certifications &amp; Education</h2>
          <div className="rose-divider" />
        </div>

        <div className="grid lg:grid-cols-2 gap-8 max-w-4xl mx-auto">

          {/* Certification card */}
          <div className={`reveal rounded-2xl border border-rose-gold/20 hover:border-rose-gold/40 transition-all duration-300 hover:shadow-rose-md overflow-hidden group ${dark ? 'bg-dark-600' : 'bg-light-600'}`}>
            <div className="h-1 bg-gradient-to-r from-rose-gold to-rose-light" />
            <div className="p-7">
              <div className="flex items-start gap-4 mb-5">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-rose-gold/25 to-rose-soft/15 border border-rose-gold/25 flex items-center justify-center flex-shrink-0 group-hover:scale-105 transition-transform">
                  <Award size={22} className="text-rose-gold" />
                </div>
                <div>
                  <h3 className={`font-hed font-bold text-base mb-1 ${dark ? 'text-ink-primary' : 'text-ink-dark'}`}>
                    Introduction to Artificial Intelligence
                  </h3>
                  <div className="flex items-center gap-2">
                    <BookOpen size={12} className="text-rose-gold/70" />
                    <span className="font-lab text-xs tracking-wider uppercase text-rose-gold/70">Online Course</span>
                  </div>
                </div>
              </div>

              <p className="dark:text-ink-secondary text-ink-mid text-sm leading-relaxed mb-5">
                Completed a foundational course covering core AI concepts — machine learning basics,
                neural networks, problem framing and practical applications of artificial intelligence.
              </p>

              <div className="flex flex-wrap gap-2 mb-5">
                {['Machine Learning Basics', 'AI Fundamentals', 'Neural Networks', 'Problem Framing'].map(t => (
                  <span key={t} className="skill-tag">{t}</span>
                ))}
              </div>

              <div className="flex items-center gap-2 px-3 py-1.5 w-fit rounded-full bg-emerald-500/10 border border-emerald-500/25">
                <CheckCircle size={13} className="text-emerald-400" />
                <span className="text-emerald-400 font-lab text-xs tracking-wider uppercase font-semibold">Completed</span>
              </div>
            </div>
          </div>

          {/* Education card */}
          <div className={`reveal rounded-2xl border border-rose-gold/20 hover:border-rose-gold/40 transition-all duration-300 hover:shadow-rose-md overflow-hidden group ${dark ? 'bg-dark-600' : 'bg-light-600'}`}>
            <div className="h-1 bg-gradient-to-r from-rose-deep to-rose-gold" />
            <div className="p-7">
              <div className="flex items-start gap-4 mb-5">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-rose-gold/25 to-rose-soft/15 border border-rose-gold/25 flex items-center justify-center flex-shrink-0 group-hover:scale-105 transition-transform">
                  <GraduationCap size={22} className="text-rose-gold" />
                </div>
                <div>
                  <h3 className={`font-hed font-bold text-base mb-1 ${dark ? 'text-ink-primary' : 'text-ink-dark'}`}>
                    B.E. Computer Science &amp; Engineering
                  </h3>
                  <div className="flex items-center gap-2">
                    <BookOpen size={12} className="text-rose-gold/70" />
                    <span className="font-lab text-xs tracking-wider uppercase text-rose-gold/70">PESITM, Shivamogga</span>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3 mb-5">
                {[
                  { l: 'Degree',    v: 'B.E.' },
                  { l: 'Branch',    v: 'CS&E' },
                  { l: 'Semester',  v: '3rd' },
                  { l: 'CGPA',      v: '8.4' },
                ].map(f => (
                  <div key={f.l} className={`rounded-xl px-3 py-2.5 border border-rose-gold/12 ${dark ? 'bg-dark-700' : 'bg-light-800'}`}>
                    <p className="font-lab text-xs uppercase tracking-wider text-rose-gold/60 mb-0.5">{f.l}</p>
                    <p className={`font-hed font-bold text-sm ${dark ? 'text-ink-primary' : 'text-ink-dark'}`}>{f.v}</p>
                  </div>
                ))}
              </div>

              <div className="flex flex-wrap gap-2">
                {['Data Structures', 'OOP', 'OS', 'AI', 'Software Engineering'].map(t => (
                  <span key={t} className="skill-tag">{t}</span>
                ))}
              </div>
            </div>
          </div>

        </div>

        <div className="reveal mt-8 text-center">
          <p className="dark:text-ink-muted text-ink-mid text-sm italic font-dis">
            Continuously learning — more certifications and achievements in progress.
          </p>
        </div>

      </div>
    </section>
  )
}
