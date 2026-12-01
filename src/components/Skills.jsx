import React from 'react'

const featured = [
  { name: 'Python',                  icon: '🐍', desc: 'Scripting, automation and AI exploration' },
  { name: 'C Programming',           icon: '⚙️', desc: 'Systems programming and hardware control' },
  { name: 'Java',                    icon: '☕', desc: 'Object-oriented programming' },
  { name: 'Artificial Intelligence', icon: '🤖', desc: 'AI fundamentals — certified course completed' },
  { name: 'Software Development',    icon: '🛠️', desc: 'SDLC, project building, design patterns' },
  { name: 'Problem-Solving',         icon: '🧩', desc: 'Algorithms, logical thinking, hackathons' },
]

const categories = [
  { cat: 'Programming Languages', items: ['Python', 'C Programming', 'Java'] },
  { cat: 'Areas of Interest',     items: ['Artificial Intelligence', 'Software Development', 'Problem-Solving', 'Embedded Systems'] },
  { cat: 'Tools & Concepts',      items: ['Microcontrollers', 'Sensor Integration', 'Automation', 'OOP', 'Algorithms'] },
  { cat: 'Soft Skills',           items: ['Teamwork', 'Communication', 'Innovation', 'Critical Thinking', 'Adaptability'] },
]

export default function Skills() {
  return (
    <section id="skills" className="py-24 relative overflow-hidden dark:bg-dark-800 bg-[#FAF8F6]">
      <div className="absolute top-0 inset-x-0 h-px" style={{ background: 'linear-gradient(to right,transparent,rgba(168,121,105,0.3),transparent)' }} />
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">

        <div className="text-center mb-16">
          <div className="reveal"><span className="section-label mb-4 inline-flex">My Technical Skills</span></div>
          <h2 className="reveal section-title dark:text-ink-primary text-[#252225] mb-3">Skills &amp; Expertise</h2>
          <div className="rose-divider" />
          <p className="reveal dark:text-ink-secondary text-[#716965] mt-4 max-w-xl mx-auto">Languages and domains developed through coursework, projects and self-learning.</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 mb-14">
          {featured.map((s, i) => (
            <div key={s.name} className="reveal rounded-2xl p-6 dark:bg-dark-600 bg-white transition-all duration-300 hover:-translate-y-1.5 group"
              style={{ border: '1px solid rgba(168,121,105,0.12)', transitionDelay: `${i*70}ms` }}>
              <div className="flex items-center gap-4 mb-4">
                <span className="text-3xl group-hover:scale-110 transition-transform duration-300">{s.icon}</span>
                <div>
                  <h3 className="font-hed font-semibold text-sm dark:text-ink-primary text-[#252225]">{s.name}</h3>
                  <div className="mt-1.5 h-0.5 rounded-full group-hover:w-14 transition-all duration-300" style={{ width: '2rem', background: '#A87969' }} />
                </div>
              </div>
              <p className="dark:text-ink-secondary text-[#716965] text-sm leading-relaxed">{s.desc}</p>
            </div>
          ))}
        </div>

        <div className="reveal space-y-5">
          {categories.map(cat => (
            <div key={cat.cat} className="rounded-2xl p-6 dark:bg-dark-600 bg-white" style={{ border: '1px solid rgba(168,121,105,0.10)' }}>
              <p className="font-lab text-xs tracking-widest uppercase mb-4" style={{ color: '#A87969' }}>{cat.cat}</p>
              <div className="flex flex-wrap gap-2.5">
                {cat.items.map(item => <span key={item} className="skill-tag">{item}</span>)}
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  )
}
