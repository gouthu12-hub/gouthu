import React, { useState } from 'react'
import { ChevronDown, ChevronUp } from 'lucide-react'

const projects = [
  {
    id: 1, emoji: '🚉', title: 'Smart Railway Gate', category: 'Embedded Systems',
    short: 'An academic prototype focused on railway gate automation and smart systems to support safer railway-crossing operations.',
    long: 'Demonstrates how sensor-based input can trigger gate mechanisms automatically, reducing manual intervention and improving safety at level crossings.',
    features: ['Automated gate control via train detection', 'Sensor-based trigger system', 'Safety-first embedded design', 'Microcontroller programming'],
    tech: ['Embedded C', 'Microcontroller', 'Sensors', 'Automation'],
  },
  {
    id: 2, emoji: '🌡️', title: 'Temperature-Based Fan Speed Controller', category: 'Control Systems',
    short: 'An academic project demonstrating automatic fan speed regulation based on ambient temperature readings.',
    long: 'The system reads temperature sensor values and proportionally modulates motor speed using PWM signals — a core concept in thermal management.',
    features: ['Real-time temperature sensing', 'Automatic PWM-based speed control', 'Feedback control system principles', 'Practical embedded application'],
    tech: ['C Programming', 'Microcontroller', 'Temperature Sensor', 'PWM Control'],
  },
]

export default function Projects() {
  const [expanded, setExpanded] = useState(null)

  return (
    <section id="projects" className="py-24 relative overflow-hidden dark:bg-dark-700 bg-[#F0EBE7]">
      <div className="absolute top-0 inset-x-0 h-px" style={{ background: 'linear-gradient(to right,transparent,rgba(168,121,105,0.3),transparent)' }} />
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">

        <div className="text-center mb-16">
          <div className="reveal"><span className="section-label mb-4 inline-flex">What I've Built</span></div>
          <h2 className="reveal section-title dark:text-ink-primary text-[#252225] mb-3">Academic Projects</h2>
          <div className="rose-divider" />
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {projects.map((p, i) => (
            <div key={p.id} className="reveal rounded-2xl dark:bg-dark-600 bg-white overflow-hidden transition-all duration-300 hover:shadow-rose-sm"
              style={{ border: '1px solid rgba(168,121,105,0.12)', transitionDelay: `${i*100}ms` }}>
              <div className="h-1.5" style={{ background: 'linear-gradient(to right,#A87969,#D9B4A7)' }} />
              <div className="p-7">
                <div className="flex items-start gap-4 mb-4">
                  <span className="text-4xl">{p.emoji}</span>
                  <div>
                    <span className="font-lab text-xs tracking-widest uppercase block mb-1" style={{ color: 'rgba(168,121,105,0.7)' }}>{p.category}</span>
                    <h3 className="font-hed font-bold text-lg dark:text-ink-primary text-[#252225]">{p.title}</h3>
                  </div>
                </div>
                <p className="dark:text-ink-secondary text-[#716965] text-sm leading-relaxed mb-5">{p.short}</p>
                {expanded === p.id && (
                  <div className="mb-5 pl-4" style={{ borderLeft: '2px solid rgba(168,121,105,0.3)' }}>
                    <p className="dark:text-ink-secondary text-[#716965] text-sm leading-relaxed mb-4">{p.long}</p>
                    <p className="font-lab text-xs tracking-wider uppercase mb-2" style={{ color: '#A87969' }}>Key Features</p>
                    <ul className="space-y-1.5">
                      {p.features.map(f => (
                        <li key={f} className="flex items-start gap-2 dark:text-ink-secondary text-[#716965] text-sm">
                          <span style={{ color: '#A87969' }} className="mt-0.5 flex-shrink-0">▸</span>{f}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
                <div className="flex flex-wrap gap-2 mb-5">
                  {p.tech.map(t => <span key={t} className="skill-tag">{t}</span>)}
                </div>
                <button onClick={() => setExpanded(expanded === p.id ? null : p.id)}
                  className="flex items-center gap-1.5 text-sm font-lab tracking-wider uppercase transition-colors"
                  style={{ color: '#A87969' }}>
                  {expanded === p.id ? <><ChevronUp size={14} />Show Less</> : <><ChevronDown size={14} />View Details</>}
                </button>
              </div>
            </div>
          ))}
        </div>

        <div className="reveal mt-10 text-center">
          <div className="inline-flex items-center gap-3 px-6 py-4 rounded-2xl dark:bg-dark-600 bg-white" style={{ border: '2px dashed rgba(168,121,105,0.25)' }}>
            <span className="text-2xl">🔧</span>
            <div className="text-left">
              <p className="dark:text-ink-secondary text-[#716965] text-sm font-hed font-medium">More projects in progress...</p>
              <p className="dark:text-ink-muted text-[#716965] text-xs">Actively building and exploring new ideas.</p>
            </div>
          </div>
        </div>

      </div>
    </section>
  )
}
