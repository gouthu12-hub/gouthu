import React from 'react'
import { Zap } from 'lucide-react'
import { useTheme } from '../context/ThemeContext'

const skills = [
  { cat: 'Programming Languages', items: ['Python', 'C Programming', 'Java'] },
  { cat: 'Areas of Interest',     items: ['Artificial Intelligence', 'Software Development', 'Problem-Solving', 'Embedded Systems'] },
  { cat: 'Tools & Concepts',      items: ['Microcontrollers', 'Sensor Integration', 'Automation', 'OOP', 'Algorithms'] },
  { cat: 'Soft Skills',           items: ['Teamwork', 'Communication', 'Innovation', 'Critical Thinking', 'Adaptability'] },
]

const featured = [
  { name: 'Python',                 icon: '🐍', desc: 'Scripting, automation and AI exploration' },
  { name: 'C Programming',          icon: '⚙️', desc: 'Systems programming and hardware control' },
  { name: 'Java',                   icon: '☕', desc: 'Object-oriented programming' },
  { name: 'Artificial Intelligence',icon: '🤖', desc: 'AI fundamentals — certified course' },
  { name: 'Software Development',   icon: '🛠️', desc: 'SDLC, project building, design patterns' },
  { name: 'Problem-Solving',        icon: '🧩', desc: 'Algorithms, logical thinking, hackathons' },
]

export default function Skills() {
  const { dark } = useTheme()

  return (
    <section id="skills" className={`py-24 relative overflow-hidden ${dark ? 'bg-dark-800' : 'bg-light-900'}`}>
      <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-rose-gold/30 to-transparent" />

      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">

        {/* Header */}
        <div className="text-center mb-16">
          <div className="reveal"><span className="section-label mb-4 inline-flex"><Zap size={12} />My Technical Skills</span></div>
          <h2 className="reveal section-title mb-3">Skills &amp; Expertise</h2>
          <div className="rose-divider" />
          <p className="reveal dark:text-ink-secondary text-ink-mid mt-4 max-w-xl mx-auto">
            Languages and domains developed through coursework, projects and self-learning.
          </p>
        </div>

        {/* Featured cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 mb-14">
          {featured.map((s, i) => (
            <div
              key={s.name}
              className={`reveal rounded-2xl p-6 border border-rose-gold/12 hover:border-rose-gold/40 transition-all duration-300 hover:-translate-y-1.5 hover:shadow-rose-sm group
                ${dark ? 'bg-dark-600' : 'bg-light-600'}`}
              style={{ transitionDelay: `${i * 70}ms` }}
            >
              <div className="flex items-center gap-4 mb-4">
                <span className="text-3xl group-hover:scale-110 transition-transform duration-300">{s.icon}</span>
                <div>
                  <h3 className={`font-hed font-semibold text-sm ${dark ? 'text-ink-primary' : 'text-ink-dark'}`}>{s.name}</h3>
                  {/* Rose accent bar */}
                  <div className="mt-1.5 w-8 h-0.5 bg-rose-gold rounded-full group-hover:w-14 transition-all duration-300" />
                </div>
              </div>
              <p className="dark:text-ink-secondary text-ink-mid text-sm leading-relaxed">{s.desc}</p>
            </div>
          ))}
        </div>

        {/* Tag clouds by category */}
        <div className="reveal space-y-7">
          {skills.map(cat => (
            <div key={cat.cat} className={`rounded-2xl p-6 border border-rose-gold/10 ${dark ? 'bg-dark-600' : 'bg-light-600'}`}>
              <p className="font-lab text-xs tracking-widest uppercase text-rose-gold mb-4">{cat.cat}</p>
              <div className="flex flex-wrap gap-2.5">
                {cat.items.map(item => (
                  <span key={item} className="skill-tag">{item}</span>
                ))}
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  )
}
