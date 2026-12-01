import React from 'react'
import { Trophy, Users, Lightbulb, Clock, Zap } from 'lucide-react'
import { useTheme } from '../context/ThemeContext'

const hackathons = [
  {
    n: '01',
    title: 'Hackathon #1',
    focus: 'Idea Development',
    desc: 'My first competitive hackathon — learning rapid ideation, teamwork under pressure, and transforming a concept into a working prototype within hours.',
    skills: ['Ideation', 'Teamwork', 'Presentation'],
  },
  {
    n: '02',
    title: 'Hackathon #2',
    focus: 'Problem Solving',
    desc: 'Deepened collaborative problem-solving skills. Applied technical knowledge to a real challenge, strengthening both coding ability and team communication.',
    skills: ['Problem Solving', 'Coding', 'Collaboration'],
  },
  {
    n: '03',
    title: 'Hackathon #3',
    focus: 'Innovation',
    desc: 'Focused on innovation and execution within competitive time frames — sharpening creative thinking and delivery under real-world constraints.',
    skills: ['Innovation', 'Execution', 'Creative Thinking'],
  },
]

const stats = [
  { icon: Trophy,    value: '3',   label: 'Hackathons' },
  { icon: Users,     value: '∞',   label: 'Collaboration' },
  { icon: Lightbulb, value: '100+',label: 'Ideas Generated' },
  { icon: Clock,     value: '24h', label: 'Sprint Delivery' },
]

export default function Experience() {
  const { dark } = useTheme()

  return (
    <section id="experience" className={`py-24 relative overflow-hidden ${dark ? 'bg-dark-800' : 'bg-light-900'}`}>
      <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-rose-gold/30 to-transparent" />

      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">

        {/* Header */}
        <div className="text-center mb-16">
          <div className="reveal"><span className="section-label mb-4 inline-flex"><Zap size={12} />Competitive Experience</span></div>
          <h2 className="reveal section-title mb-3">Hackathon Experience</h2>
          <div className="rose-divider" />
          <p className="reveal dark:text-ink-secondary text-ink-mid mt-4 max-w-xl mx-auto">
            Three hackathons — each one sharpening my ability to build, collaborate and innovate under pressure.
          </p>
        </div>

        {/* Stats */}
        <div className="reveal grid grid-cols-2 md:grid-cols-4 gap-4 mb-14">
          {stats.map(s => (
            <div key={s.label} className={`rounded-2xl p-5 text-center border border-rose-gold/12 hover:border-rose-gold/30 transition-all duration-300 hover:-translate-y-1 group ${dark ? 'bg-dark-600' : 'bg-light-600'}`}>
              <s.icon size={20} className="text-rose-gold mx-auto mb-3 group-hover:scale-110 transition-transform" />
              <div className="font-dis font-semibold text-2xl text-rose-gold mb-1">{s.value}</div>
              <div className="font-lab text-xs tracking-widest uppercase dark:text-ink-secondary text-ink-mid">{s.label}</div>
            </div>
          ))}
        </div>

        {/* Timeline */}
        <div className="relative max-w-3xl mx-auto">
          {/* Vertical line */}
          <div className="absolute left-8 top-0 bottom-0 w-px bg-gradient-to-b from-rose-gold/50 via-rose-gold/20 to-transparent hidden sm:block" />

          <div className="space-y-8">
            {hackathons.map((h, i) => (
              <div
                key={h.n}
                className="reveal relative flex gap-6 items-start"
                style={{ transitionDelay: `${i * 110}ms` }}
              >
                {/* Number circle */}
                <div className="hidden sm:flex flex-shrink-0 w-16 h-16 rounded-full bg-gradient-to-br from-rose-gold to-rose-deep items-center justify-center shadow-rose-md z-10">
                  <span className="font-dis font-bold text-white text-lg">{h.n}</span>
                </div>

                {/* Card */}
                <div className={`flex-1 rounded-2xl p-6 border border-rose-gold/12 hover:border-rose-gold/35 transition-all duration-300 hover:shadow-rose-sm ${dark ? 'bg-dark-600' : 'bg-light-600'}`}>
                  <div className="flex items-start justify-between gap-4 mb-3">
                    <div>
                      <h3 className={`font-hed font-bold text-base ${dark ? 'text-ink-primary' : 'text-ink-dark'}`}>{h.title}</h3>
                      <span className="font-lab text-xs tracking-widest uppercase text-rose-gold">{h.focus}</span>
                    </div>
                    <span className="sm:hidden font-dis font-bold text-2xl text-rose-gold">{h.n}</span>
                  </div>
                  <p className="dark:text-ink-secondary text-ink-mid text-sm leading-relaxed mb-4">{h.desc}</p>
                  <div className="flex flex-wrap gap-2">
                    {h.skills.map(sk => (
                      <span key={sk} className="skill-tag">{sk}</span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Key takeaways */}
        <div className={`reveal mt-14 rounded-2xl p-8 border border-rose-gold/15 ${dark ? 'bg-dark-600' : 'bg-light-600'}`}>
          <h3 className={`font-hed font-semibold text-lg mb-6 text-center ${dark ? 'text-ink-primary' : 'text-ink-dark'}`}>
            What I Gained
          </h3>
          <div className="grid sm:grid-cols-3 gap-6 text-center">
            {[
              { icon: '🤝', t: 'Teamwork',  d: 'Collaborated with diverse teams to deliver solutions under time pressure.' },
              { icon: '💡', t: 'Innovation', d: 'Developed the ability to generate impactful ideas within tight constraints.' },
              { icon: '⚡', t: 'Execution',  d: 'Learned to rapidly prototype and deliver functional products competitively.' },
            ].map(item => (
              <div key={item.t}>
                <div className="text-3xl mb-3">{item.icon}</div>
                <h4 className={`font-hed font-semibold text-sm mb-2 ${dark ? 'text-ink-primary' : 'text-ink-dark'}`}>{item.t}</h4>
                <p className="dark:text-ink-secondary text-ink-mid text-sm leading-relaxed">{item.d}</p>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  )
}
