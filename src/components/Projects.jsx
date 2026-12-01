import React, { useState } from 'react'
import { Folder, ChevronDown, ChevronUp } from 'lucide-react'
import { useTheme } from '../context/ThemeContext'

const projects = [
  {
    id: 1,
    emoji: '🚉',
    title: 'Smart Railway Gate',
    category: 'Embedded Systems',
    short: 'An academic prototype focused on railway gate automation and smart systems to support safer railway-crossing operations.',
    long: 'This project demonstrates how sensor-based input can trigger gate mechanisms automatically, reducing manual intervention and improving safety at level crossings. The prototype explores core embedded programming and automation principles.',
    features: ['Automated gate control via train detection', 'Sensor-based trigger system', 'Safety-first embedded design', 'Microcontroller programming'],
    tech: ['Embedded C', 'Microcontroller', 'Sensors', 'Automation'],
    color: 'from-rose-gold/20 to-rose-soft/10',
  },
  {
    id: 2,
    emoji: '🌡️',
    title: 'Temperature-Based Fan Speed Controller',
    category: 'Control Systems',
    short: 'An academic project demonstrating automatic fan speed regulation based on ambient temperature readings.',
    long: 'The system reads temperature sensor values and proportionally modulates motor speed using PWM signals — a core concept in thermal management and embedded control systems.',
    features: ['Real-time temperature sensing', 'Automatic PWM-based speed control', 'Feedback control system principles', 'Practical embedded application'],
    tech: ['C Programming', 'Microcontroller', 'Temperature Sensor', 'PWM Control'],
    color: 'from-rose-soft/20 to-rose-gold/10',
  },
]

export default function Projects() {
  const { dark } = useTheme()
  const [expanded, setExpanded] = useState(null)

  return (
    <section id="projects" className={`py-24 relative overflow-hidden ${dark ? 'bg-dark-700' : 'bg-light-800'}`}>
      <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-rose-gold/30 to-transparent" />

      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">

        {/* Header */}
        <div className="text-center mb-16">
          <div className="reveal"><span className="section-label mb-4 inline-flex"><Folder size={12} />What I've Built</span></div>
          <h2 className="reveal section-title mb-3">Academic Projects</h2>
          <div className="rose-divider" />
          <p className="reveal dark:text-ink-secondary text-ink-mid mt-4 max-w-xl mx-auto">
            Practical prototypes built to explore real-world engineering challenges.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {projects.map((p, i) => (
            <div
              key={p.id}
              className={`reveal rounded-2xl border border-rose-gold/12 hover:border-rose-gold/35 transition-all duration-300 overflow-hidden group
                ${dark ? 'bg-dark-600' : 'bg-light-600'} hover:shadow-rose-sm`}
              style={{ transitionDelay: `${i * 100}ms` }}
            >
              {/* Top colour band */}
              <div className={`h-1.5 bg-gradient-to-r ${p.color.replace('/20', '').replace('/10', '')} from-rose-gold to-rose-light`} />

              <div className="p-7">
                {/* Header */}
                <div className="flex items-start gap-4 mb-4">
                  <span className="text-4xl group-hover:scale-105 transition-transform duration-300">{p.emoji}</span>
                  <div className="flex-1">
                    <span className="font-lab text-xs tracking-widest uppercase text-rose-gold/70 mb-1 block">{p.category}</span>
                    <h3 className={`font-hed font-bold text-lg ${dark ? 'text-ink-primary' : 'text-ink-dark'}`}>{p.title}</h3>
                  </div>
                </div>

                <p className="dark:text-ink-secondary text-ink-mid text-sm leading-relaxed mb-5">{p.short}</p>

                {/* Expandable */}
                {expanded === p.id && (
                  <div className="mb-5 space-y-4 border-l-2 border-rose-gold/30 pl-4">
                    <p className="dark:text-ink-secondary text-ink-mid text-sm leading-relaxed">{p.long}</p>
                    <div>
                      <p className="font-lab text-xs tracking-wider uppercase text-rose-gold mb-2">Key Features</p>
                      <ul className="space-y-1.5">
                        {p.features.map(f => (
                          <li key={f} className="flex items-start gap-2 dark:text-ink-secondary text-ink-mid text-sm">
                            <span className="text-rose-gold mt-0.5 flex-shrink-0">▸</span>{f}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                )}

                {/* Tech tags */}
                <div className="flex flex-wrap gap-2 mb-5">
                  {p.tech.map(t => (
                    <span key={t} className="skill-tag">{t}</span>
                  ))}
                </div>

                {/* Toggle */}
                <button
                  onClick={() => setExpanded(expanded === p.id ? null : p.id)}
                  className="flex items-center gap-1.5 text-rose-gold hover:text-rose-light text-sm font-lab tracking-wider uppercase transition-colors duration-200"
                >
                  {expanded === p.id ? (<><ChevronUp size={14} />Show Less</>) : (<><ChevronDown size={14} />View Details</>)}
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* More coming */}
        <div className="reveal mt-10 text-center">
          <div className={`inline-flex items-center gap-3 px-6 py-4 rounded-2xl border border-dashed border-rose-gold/25 ${dark ? 'bg-dark-600' : 'bg-light-600'}`}>
            <span className="text-2xl">🔧</span>
            <div className="text-left">
              <p className="dark:text-ink-secondary text-ink-mid text-sm font-hed font-medium">More projects in progress...</p>
              <p className="dark:text-ink-muted text-ink-mid text-xs">Actively building and exploring new ideas.</p>
            </div>
          </div>
        </div>

      </div>
    </section>
  )
}
