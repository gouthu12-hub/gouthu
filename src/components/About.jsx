import React from 'react'
import { GraduationCap, Lightbulb, Code2, Target, Heart, Users } from 'lucide-react'

const cards = [
  { icon: GraduationCap, title: 'Education',          desc: 'B.E. CS&E at PESITM, Shivamogga. 3rd Semester · CGPA 8.4' },
  { icon: Code2,         title: 'Technical Interests', desc: 'Python, C, Java — focused on AI, software development and embedded systems.' },
  { icon: Lightbulb,     title: 'Project Experience',  desc: 'Smart Railway Gate & Temperature-based Fan Speed Controller — real engineering prototypes.' },
  { icon: Target,        title: 'Career Aspirations',  desc: 'Eager to contribute to innovative software products and grow as a developer.' },
  { icon: Users,         title: 'Team Collaboration',  desc: 'Competed in 3 hackathons — experienced in rapid teamwork and idea execution.' },
  { icon: Heart,         title: 'Continuous Learning',  desc: 'Always exploring — from AI certifications to new programming paradigms.' },
]

export default function About() {
  return (
    <section id="about" className="py-24 relative overflow-hidden dark:bg-dark-700 bg-[#F0EBE7]">
      <div className="absolute top-0 inset-x-0 h-px" style={{ background: 'linear-gradient(to right, transparent, rgba(168,121,105,0.3), transparent)' }} />
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">

        <div className="text-center mb-16">
          <div className="reveal"><span className="section-label mb-4 inline-flex">A Little About Me</span></div>
          <h2 className="reveal section-title dark:text-ink-primary text-[#252225] mb-3">Who I Am</h2>
          <div className="rose-divider" />
        </div>

        <div className="grid lg:grid-cols-2 gap-16 items-center mb-16">
          {/* Photo */}
          <div className="reveal flex justify-center">
            <div className="relative w-56 h-56 sm:w-64 sm:h-64">
              <div className="absolute -inset-0.5 rounded-2xl" style={{ background: 'linear-gradient(135deg,#A87969,#D9B4A7)' }} />
              <div className="relative w-full h-full rounded-2xl overflow-hidden">
                <img src="/gouthami.jpg" alt="Gouthami Bhandari" className="w-full h-full object-cover object-top"
                  onError={e => { e.target.style.display='none'; e.target.nextSibling.style.display='flex' }} />
                <div className="absolute inset-0 items-center justify-center hidden" style={{ background: 'linear-gradient(135deg,#A87969,#8B5E50)' }}>
                  <span className="font-sig text-6xl text-white">GB</span>
                </div>
              </div>
            </div>
          </div>

          {/* Text */}
          <div className="space-y-5">
            <div className="reveal">
              <p className="font-sig text-4xl" style={{ color: '#A87969' }}>Gouthami Bhandari</p>
              <p className="font-lab text-xs tracking-widest uppercase" style={{ color: 'rgba(168,121,105,0.7)' }}>CS&E Student · PESITM, Shivamogga</p>
            </div>
            <div className="reveal space-y-4 dark:text-ink-secondary text-[#716965] leading-relaxed">
              <p>I'm a <span style={{ color: '#A87969' }} className="font-semibold">Computer Science &amp; Engineering</span> student at PESITM, Shivamogga, maintaining a CGPA of <span style={{ color: '#A87969' }} className="font-semibold">8.4</span>.</p>
              <p>My journey in technology is driven by curiosity. From writing my first lines of Python to building embedded systems prototypes, I approach each challenge with the mindset of an engineer and the creativity of a designer.</p>
              <p>I believe the most meaningful technology solves real problems. Whether competing in hackathons, exploring artificial intelligence, or collaborating with teammates — I always bring innovation and passion.</p>
            </div>
            <div className="reveal grid grid-cols-2 gap-3 pt-2">
              {[['Degree','B.E. CS&E'],['College','PESITM'],['Semester','3rd Semester'],['CGPA','8.4']].map(([l,v]) => (
                <div key={l} className="rounded-xl px-4 py-3 dark:bg-dark-600 bg-white" style={{ border: '1px solid rgba(168,121,105,0.2)' }}>
                  <p className="font-lab text-xs tracking-wider uppercase mb-0.5" style={{ color: 'rgba(168,121,105,0.7)' }}>{l}</p>
                  <p className="font-hed font-semibold text-sm dark:text-ink-primary text-[#252225]">{v}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {cards.map((c, i) => (
            <div key={c.title} className="reveal rounded-2xl p-6 dark:bg-dark-600 bg-white transition-all duration-300 hover:-translate-y-1 group"
              style={{ border: '1px solid rgba(168,121,105,0.12)', transitionDelay: `${i*70}ms` }}>
              <div className="w-10 h-10 rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform"
                style={{ background: 'rgba(168,121,105,0.12)', border: '1px solid rgba(168,121,105,0.2)' }}>
                <c.icon size={18} style={{ color: '#A87969' }} />
              </div>
              <h4 className="font-hed font-semibold text-sm mb-2 dark:text-ink-primary text-[#252225]">{c.title}</h4>
              <p className="dark:text-ink-secondary text-[#716965] text-sm leading-relaxed">{c.desc}</p>
            </div>
          ))}
        </div>

      </div>
    </section>
  )
}
