import React from 'react'
import { Trophy, Users, Lightbulb, Clock } from 'lucide-react'

const hackathons = [
  { n:'01', title:'Hackathon #1', focus:'Idea Development', desc:'My first competitive hackathon — learning rapid ideation, teamwork under pressure, and transforming a concept into a working prototype.', skills:['Ideation','Teamwork','Presentation'] },
  { n:'02', title:'Hackathon #2', focus:'Problem Solving',  desc:'Deepened collaborative problem-solving skills. Applied technical knowledge to a real challenge, strengthening coding ability and team communication.', skills:['Problem Solving','Coding','Collaboration'] },
  { n:'03', title:'Hackathon #3', focus:'Innovation',       desc:'Focused on innovation and execution within competitive time frames — sharpening creative thinking and delivery under real-world constraints.', skills:['Innovation','Execution','Creative Thinking'] },
]

const stats = [
  { icon: Trophy,    value: '3',    label: 'Hackathons' },
  { icon: Users,     value: '∞',    label: 'Collaboration' },
  { icon: Lightbulb, value: '100+', label: 'Ideas Generated' },
  { icon: Clock,     value: '24h',  label: 'Sprint Delivery' },
]

export default function Experience() {
  return (
    <section id="experience" className="py-24 relative overflow-hidden dark:bg-dark-800 bg-[#FAF8F6]">
      <div className="absolute top-0 inset-x-0 h-px" style={{ background: 'linear-gradient(to right,transparent,rgba(168,121,105,0.3),transparent)' }} />
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">

        <div className="text-center mb-16">
          <div className="reveal"><span className="section-label mb-4 inline-flex">Competitive Experience</span></div>
          <h2 className="reveal section-title dark:text-ink-primary text-[#252225] mb-3">Hackathon Experience</h2>
          <div className="rose-divider" />
        </div>

        <div className="reveal grid grid-cols-2 md:grid-cols-4 gap-4 mb-14">
          {stats.map(s => (
            <div key={s.label} className="rounded-2xl p-5 text-center dark:bg-dark-600 bg-white transition-all duration-300 hover:-translate-y-1 group"
              style={{ border: '1px solid rgba(168,121,105,0.12)' }}>
              <s.icon size={20} className="mx-auto mb-3 group-hover:scale-110 transition-transform" style={{ color: '#A87969' }} />
              <div className="font-dis font-semibold text-2xl mb-1" style={{ color: '#A87969' }}>{s.value}</div>
              <div className="font-lab text-xs tracking-widest uppercase dark:text-ink-secondary text-[#716965]">{s.label}</div>
            </div>
          ))}
        </div>

        <div className="relative max-w-3xl mx-auto">
          <div className="absolute left-8 top-0 bottom-0 w-px hidden sm:block" style={{ background: 'linear-gradient(to bottom,rgba(168,121,105,0.5),rgba(168,121,105,0.1),transparent)' }} />
          <div className="space-y-8">
            {hackathons.map((h, i) => (
              <div key={h.n} className="reveal relative flex gap-6 items-start" style={{ transitionDelay: `${i*110}ms` }}>
                <div className="hidden sm:flex flex-shrink-0 w-16 h-16 rounded-full items-center justify-center shadow-rose-md z-10"
                  style={{ background: 'linear-gradient(135deg,#A87969,#8B5E50)' }}>
                  <span className="font-dis font-bold text-white text-lg">{h.n}</span>
                </div>
                <div className="flex-1 rounded-2xl p-6 dark:bg-dark-600 bg-white transition-all duration-300 hover:shadow-rose-sm"
                  style={{ border: '1px solid rgba(168,121,105,0.12)' }}>
                  <div className="mb-3">
                    <h3 className="font-hed font-bold text-base dark:text-ink-primary text-[#252225]">{h.title}</h3>
                    <span className="font-lab text-xs tracking-widest uppercase" style={{ color: '#A87969' }}>{h.focus}</span>
                  </div>
                  <p className="dark:text-ink-secondary text-[#716965] text-sm leading-relaxed mb-4">{h.desc}</p>
                  <div className="flex flex-wrap gap-2">
                    {h.skills.map(sk => <span key={sk} className="skill-tag">{sk}</span>)}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  )
}
